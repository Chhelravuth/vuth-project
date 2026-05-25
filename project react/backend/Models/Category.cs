namespace ClothingStore.Api.Models;

public class Category
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string AgeGroup { get; set; } = string.Empty;
    public ICollection<Product> Products { get; set; } = new List<Product>();
}
