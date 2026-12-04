import { sql, type Kysely } from 'kysely'

export async function up(db: Kysely<any>): Promise<void> {
    await db.schema
        .createTable('nse_equity_bhavcopies')
        .addColumn('symbol', 'text', (col) => col.notNull())
        .addColumn('series', 'text', (col) => col.notNull())
        .addColumn('date', 'date', (col) => col.notNull())
        .addColumn('prev_close', 'numeric(12, 2)', (col) => col.notNull())
        .addColumn('open_price', 'numeric(12, 2)', (col) => col.notNull())
        .addColumn('high_price', 'numeric(12, 2)', (col) => col.notNull())
        .addColumn('low_price', 'numeric(12, 2)', (col) => col.notNull())
        .addColumn('last_price', 'numeric(12, 2)', (col) => col.notNull())
        .addColumn('close_price', 'numeric(12, 2)', (col) => col.notNull())
        .addColumn('average_price', 'numeric(12, 2)', (col) => col.notNull())
        .addColumn('total_traded_quantity', 'bigint', (col) => col.notNull())
        .addColumn('turnover_in_lakhs', 'numeric(20, 2)', (col) =>
            col.notNull()
        )
        .addColumn('number_of_trades', 'integer', (col) => col.notNull())
        .addColumn('delivery_quantity', 'bigint', (col) => col.notNull())
        .addPrimaryKeyConstraint('nse_equity_bhavcopies_pkey', [
            'symbol',
            'series',
            'date'
        ])
        .addCheckConstraint(
            'nse_equity_bhavcopies_prices_positive_check',
            sql`prev_close > 0 AND open_price > 0 AND high_price > 0 AND low_price > 0 AND last_price > 0 AND close_price > 0 AND average_price > 0`
        )
        .addCheckConstraint(
            'nse_equity_bhavcopies_total_traded_quantity_non_negative_check',
            sql`total_traded_quantity >= 0`
        )
        .addCheckConstraint(
            'nse_equity_bhavcopies_turnover_in_lakhs_non_negative_check',
            sql`turnover_in_lakhs >= 0`
        )
        .addCheckConstraint(
            'nse_equity_bhavcopies_number_of_trades_non_negative_check',
            sql`number_of_trades >= 0`
        )
        .addCheckConstraint(
            'nse_equity_bhavcopies_delivery_quantity_non_negative_check',
            sql`delivery_quantity >= 0`
        )
        .execute()

    await db.schema
        .createIndex('nse_equity_bhavcopies_date_idx')
        .on('nse_equity_bhavcopies')
        .column('date')
        .execute()
}

export async function down(db: Kysely<any>): Promise<void> {
    await db.schema.dropTable('nse_equity_bhavcopies').execute()
}
