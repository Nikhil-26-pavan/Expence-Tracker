/*
  # Expense Tracker Schema

  1. New Tables
    - `expenses`
      - `id` (uuid, primary key) - Unique identifier for each expense
      - `description` (text) - Description of the expense
      - `amount` (numeric) - Amount spent (supports decimals)
      - `category` (text) - Category of expense (e.g., Food, Transport, Entertainment)
      - `date` (date) - Date of the expense
      - `created_at` (timestamptz) - Timestamp when record was created
      - `user_id` (uuid) - Reference to the user who created the expense

  2. Security
    - Enable RLS on `expenses` table
    - Add policy for users to read their own expenses
    - Add policy for users to insert their own expenses
    - Add policy for users to update their own expenses
    - Add policy for users to delete their own expenses

  3. Indexes
    - Add index on `user_id` for faster queries
    - Add index on `date` for date-based filtering
*/

CREATE TABLE IF NOT EXISTS expenses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  description text NOT NULL,
  amount numeric(10, 2) NOT NULL CHECK (amount > 0),
  category text NOT NULL,
  date date NOT NULL DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now(),
  user_id uuid NOT NULL DEFAULT auth.uid()
);

ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own expenses"
  ON expenses FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own expenses"
  ON expenses FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own expenses"
  ON expenses FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own expenses"
  ON expenses FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_expenses_user_id ON expenses(user_id);
CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(date);
