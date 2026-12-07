export type Notification = {
  id: number;
  order_id: number | null;
  order_title: string | null;
  type: string;
  title: string;
  body: string;
  read_at: string | null;
  created_at: string;
};
