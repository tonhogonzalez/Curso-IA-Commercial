# Databricks notebook source
# MAGIC %md
# MAGIC # Pipeline Circulante x Rentabilidad (Target Mutable — Autoresearch Run 0)
# MAGIC Formato Databricks Source `.py`: editable en VS Code y listo para importar en Databricks Workspace / Repos.

# COMMAND ----------

from pyspark.sql import DataFrame
from pyspark.sql import functions as F
from pyspark.sql.types import StringType


@F.udf(returnType=StringType())
def _clasificar_severidad_udf(saldo: float, margen: float, ratio: float) -> str:
    """Baseline deliberadamente subóptimo con Python UDF (objetivo a eliminar en el ratchet loop)."""
    if margen < 0.0 or (saldo >= 500_000.0 and ratio < 1.5):
        return "ALTA"
    if saldo >= 100_000.0 and ratio < 2.5:
        return "MEDIA"
    return "BAJA"


def transform_cartera(
    df_clientes: DataFrame,
    df_contratos: DataFrame,
    df_rentabilidad: DataFrame,
) -> DataFrame:
    """
    Baseline Run 0 (funcionalmente correcto, pero subóptimo en Catalyst):
      - Incluye repartition() redundante antes de agregar.
      - Ejecuta Python UDF fila a fila (_clasificar_severidad_udf).
      - No pre-filtra/proyecta antes de los cruces.
    """
    df_con_agg = (
        df_contratos.repartition(4, "id_cliente")
        .groupBy("id_cliente", "mes_cierre")
        .agg(
            F.sum(F.coalesce(F.col("saldo_dispuesto"), F.lit(0.0))).alias("saldo_circulante"),
            F.count("*").alias("num_contratos"),
        )
    )

    df_ren_agg = (
        df_rentabilidad.repartition(4, "id_cliente")
        .groupBy("id_cliente", "mes_cierre")
        .agg(F.sum(F.coalesce(F.col("margen_ordinario"), F.lit(0.0))).alias("margen_ordinario"))
    )

    df_base = (
        df_clientes.join(df_con_agg, on=["id_cliente", "mes_cierre"], how="left")
        .join(df_ren_agg, on=["id_cliente", "mes_cierre"], how="left")
        .withColumn("saldo_circulante", F.round(F.coalesce(F.col("saldo_circulante"), F.lit(0.0)), 4))
        .withColumn("num_contratos", F.coalesce(F.col("num_contratos"), F.lit(0)).cast("long"))
        .withColumn("margen_ordinario", F.round(F.coalesce(F.col("margen_ordinario"), F.lit(0.0)), 4))
    )

    df_ratio = df_base.withColumn(
        "ratio_margen_pct",
        F.when(
            F.col("saldo_circulante") > F.lit(0.0),
            F.round((F.col("margen_ordinario") / F.col("saldo_circulante")) * F.lit(100.0), 4),
        ).otherwise(F.lit(0.0)),
    )

    df_final = df_ratio.withColumn(
        "severidad_alerta",
        _clasificar_severidad_udf(
            F.col("saldo_circulante"),
            F.col("margen_ordinario"),
            F.col("ratio_margen_pct"),
        ),
    )

    return df_final.select(
        "id_cliente",
        "mes_cierre",
        "segmento",
        "saldo_circulante",
        "num_contratos",
        "margen_ordinario",
        "ratio_margen_pct",
        "severidad_alerta",
    )

# COMMAND ----------

# Celda de ejecución exclusiva en Databricks (no se ejecuta al importar en eval.py local)
if __name__ == "__main__" and "spark" in globals():
    # Ejemplo de invocación en Databricks Unity Catalog:
    # df_cli = spark.table("prod_comercial.clientes.mae_clientes_mes")
    # df_con = spark.table("prod_comercial.circulante.contratos_mes")
    # df_ren = spark.table("prod_comercial.finanzas.rentabilidad_cliente_mes")
    # df_out = transform_cartera(df_cli, df_con, df_ren)
    # display(df_out)
    pass
