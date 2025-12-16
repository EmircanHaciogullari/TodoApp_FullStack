namespace TodoAppApi.Models
{
    public class TodoItem
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty; // Görev metni
        public bool IsCompleted { get; set; } // Tamamlandı mı?
    }
}