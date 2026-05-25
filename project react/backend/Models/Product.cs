namespace ClothingStore.Api.Models;

public class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string KhmerDescription { get; set; } = string.Empty;
    public string AgeCategory { get; set; } = "Adults";
    public int CategoryId { get; set; }
    public Category? Category { get; set; }
    public string ImageUrl { get; set; } = string.Empty;
    public decimal PriceUsd { get; set; }
    public decimal PriceKhr { get; set; }
    public int Stock { get; set; }
}
