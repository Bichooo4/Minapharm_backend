import 'dotenv/config';
import { pool } from '../config/db.js';

(async () => {
  const createPublicSchema = `
  CREATE SCHEMA IF NOT EXISTS public;
  `;

  const setSearchPath = `
    SET search_path TO public;
  `;

  const createSetTimestampFunction = `
    CREATE OR REPLACE FUNCTION public.set_timestamp()
    RETURNS TRIGGER AS $$
    BEGIN
      NEW.updated_at = CURRENT_TIMESTAMP;
      RETURN NEW;
    END;
    $$ LANGUAGE plpgsql;
  `;

  const createItemsTable = `
    CREATE TABLE IF NOT EXISTS public.items (
      id SERIAL PRIMARY KEY,
      code VARCHAR(50) NOT NULL UNIQUE,
      name VARCHAR(150) NOT NULL,
      price DECIMAL(12,2) NOT NULL CHECK (price >= 0),
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `;

  const createStocksTable = `
    CREATE TABLE IF NOT EXISTS public.stocks (
      id SERIAL PRIMARY KEY,
      item_id INT NOT NULL UNIQUE REFERENCES public.items(id) ON DELETE CASCADE,
      quantity INT NOT NULL DEFAULT 0 CHECK (quantity >= 0),
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `;

  const createCustomersTable = `
    CREATE TABLE IF NOT EXISTS public.customers (
      id SERIAL PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      email VARCHAR(100) NOT NULL UNIQUE,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `;

  const createInvoiceHeadsTable = `
  CREATE TABLE IF NOT EXISTS public.invoice_heads (
    id SERIAL PRIMARY KEY,
    code VARCHAR(30) NOT NULL UNIQUE,
    customer_id INT NOT NULL REFERENCES public.customers(id) ON DELETE RESTRICT,
    invoice_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    invoice_type VARCHAR(20) NOT NULL CHECK (invoice_type IN ('SALE', 'RETURN')),
    total_amount DECIMAL(12,2) NOT NULL DEFAULT 0 CHECK (total_amount >= 0),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  `;

  const createInvoiceDetailsTable = `
    CREATE TABLE IF NOT EXISTS public.invoice_details (
      id SERIAL PRIMARY KEY,
      invoice_id INT NOT NULL REFERENCES public.invoice_heads(id) ON DELETE CASCADE,
      item_id INT NOT NULL REFERENCES public.items(id) ON DELETE RESTRICT,
      quantity INT NOT NULL CHECK (quantity > 0),
      unit_price DECIMAL(12,2) NOT NULL CHECK (unit_price >= 0),
      total_price DECIMAL(12,2) NOT NULL CHECK (total_price >= 0),
      CONSTRAINT uq_invoice_details_invoice_id_item_id UNIQUE (invoice_id, item_id)
    );
  `;

  const createIndexes = `
    CREATE INDEX IF NOT EXISTS idx_items_name
      ON public.items(name);

    CREATE INDEX IF NOT EXISTS idx_customers_name
      ON public.customers(name);

    CREATE INDEX IF NOT EXISTS idx_invoice_heads_customer_id
      ON public.invoice_heads(customer_id);

    CREATE INDEX IF NOT EXISTS idx_invoice_heads_invoice_date
      ON public.invoice_heads(invoice_date);

    CREATE INDEX IF NOT EXISTS idx_invoice_heads_invoice_type
      ON public.invoice_heads(invoice_type);

    CREATE INDEX IF NOT EXISTS idx_invoice_details_item_id
      ON public.invoice_details(item_id);
  `;

  const createItemsUpdatedAtTrigger = `
    DROP TRIGGER IF EXISTS trg_items_set_timestamp ON public.items;
    CREATE TRIGGER trg_items_set_timestamp
    BEFORE UPDATE ON public.items
    FOR EACH ROW
    EXECUTE FUNCTION public.set_timestamp();
  `;

  const createStocksUpdatedAtTrigger = `
    DROP TRIGGER IF EXISTS trg_stocks_set_timestamp ON public.stocks;
    CREATE TRIGGER trg_stocks_set_timestamp
    BEFORE UPDATE ON public.stocks
    FOR EACH ROW
    EXECUTE FUNCTION public.set_timestamp();
  `;

  const createCustomersUpdatedAtTrigger = `
    DROP TRIGGER IF EXISTS trg_customers_set_timestamp ON public.customers;
    CREATE TRIGGER trg_customers_set_timestamp
    BEFORE UPDATE ON public.customers
    FOR EACH ROW
    EXECUTE FUNCTION public.set_timestamp();
  `;

  const createInvoiceHeadsUpdatedAtTrigger = `
      DROP TRIGGER IF EXISTS trg_invoice_heads_set_timestamp ON public.invoice_heads;
      CREATE TRIGGER trg_invoice_heads_set_timestamp
      BEFORE UPDATE ON public.invoice_heads
      FOR EACH ROW
      EXECUTE FUNCTION public.set_timestamp();
  `;

  try {
    await pool.query('BEGIN');

    await pool.query(createPublicSchema);
    await pool.query(setSearchPath);
    await pool.query(createSetTimestampFunction);

    await pool.query(createItemsTable);
    await pool.query(createStocksTable);
    await pool.query(createCustomersTable);
    await pool.query(createInvoiceHeadsTable);
    await pool.query(createInvoiceDetailsTable);

    await pool.query(createIndexes);

    await pool.query(createItemsUpdatedAtTrigger);
    await pool.query(createStocksUpdatedAtTrigger);
    await pool.query(createCustomersUpdatedAtTrigger);
    await pool.query(createInvoiceHeadsUpdatedAtTrigger);

    await pool.query('COMMIT');
    console.log('Sales schema created successfully');
  } catch (error) {
    await pool.query('ROLLBACK');
    console.error('Error creating schema:', error.message);
  } finally {
    await pool.end();
  }
})();