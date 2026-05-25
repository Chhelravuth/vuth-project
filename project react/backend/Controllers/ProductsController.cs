using ClothingStore.Api.Models.Dtos;
using ClothingStore.Api.Models;
using ClothingStore.Api.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ClothingStore.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController(ApplicationDbContext dbContext) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetAll(
        [FromQuery] string? search,
        [FromQuery] string? ageCategory,
        [FromQuery] string? category)
    {
        var query = dbContext.Products.Include(p => p.Category).AsQueryable();

        if (!string.IsNullOrWhiteSpace(search))
        {
            query = query.Where(p =>
                p.Name.Contains(search, StringComparison.OrdinalIgnoreCase) ||
                p.KhmerDescription.Contains(search, StringComparison.OrdinalIgnoreCase));
        }

        if (!string.IsNullOrWhiteSpace(ageCategory))
        {
            query = query.Where(p => p.AgeCategory.Equals(ageCategory, StringComparison.OrdinalIgnoreCase));
        }

        if (!string.IsNullOrWhiteSpace(category))
        {
            query = query.Where(p => p.Category != null && p.Category.Name.Equals(category, StringComparison.OrdinalIgnoreCase));
        }

        var items = await query
            .OrderBy(p => p.Id)
            .Select(p => new
            {
                p.Id,
                p.Name,
                p.KhmerDescription,
                p.AgeCategory,
                p.CategoryId,
                Category = p.Category != null ? p.Category.Name : string.Empty,
                p.ImageUrl,
                p.PriceUsd,
                p.PriceKhr,
                p.Stock
            })
            .ToListAsync();

        return Ok(items);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Product>> GetById(int id)
    {
        var product = await dbContext.Products.Include(p => p.Category).FirstOrDefaultAsync(p => p.Id == id);
        return product is null ? NotFound() : Ok(product);
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<Product>> Create(ProductUpsertDto input)
    {
        var categoryExists = await dbContext.Categories.AnyAsync(c => c.Id == input.CategoryId);
        if (!categoryExists) return BadRequest(new { message = "Category មិនត្រឹមត្រូវ" });

        var product = new Product
        {
            Name = input.Name,
            KhmerDescription = input.KhmerDescription,
            AgeCategory = input.AgeCategory,
            CategoryId = input.CategoryId,
            ImageUrl = input.ImageUrl,
            PriceUsd = input.PriceUsd,
            PriceKhr = input.PriceKhr,
            Stock = input.Stock
        };

        dbContext.Products.Add(product);
        await dbContext.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = product.Id }, product);
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Update(int id, ProductUpsertDto input)
    {
        var product = await dbContext.Products.FirstOrDefaultAsync(p => p.Id == id);
        if (product is null) return NotFound();

        product.Name = input.Name;
        product.KhmerDescription = input.KhmerDescription;
        product.AgeCategory = input.AgeCategory;
        product.CategoryId = input.CategoryId;
        product.ImageUrl = input.ImageUrl;
        product.PriceUsd = input.PriceUsd;
        product.PriceKhr = input.PriceKhr;
        product.Stock = input.Stock;
        await dbContext.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var product = await dbContext.Products.FirstOrDefaultAsync(p => p.Id == id);
        if (product is null) return NotFound();

        dbContext.Products.Remove(product);
        await dbContext.SaveChangesAsync();
        return NoContent();
    }
}
