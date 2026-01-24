export interface Education {
  id: number;
  school_name: string;
  description: string;
  start_date: string; // YYYY-MM-DD
  end_date: string | null; // null / "0000-00-00"
}
