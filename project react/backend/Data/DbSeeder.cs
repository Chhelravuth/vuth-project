using ClothingStore.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace ClothingStore.Api.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(ApplicationDbContext dbContext)
    {
        await dbContext.Database.MigrateAsync();

        if (!await dbContext.Categories.AnyAsync())
        {
            dbContext.Categories.AddRange(
                new Category { Name = "អាវយឺត", AgeGroup = "Kids" },
                new Category { Name = "អាវធំ", AgeGroup = "Teens" },
                new Category { Name = "ខោ", AgeGroup = "Adults" },
                new Category { Name = "រ៉ូប", AgeGroup = "Adults" },
                new Category { Name = "សំពត់", AgeGroup = "Teens" },
                new Category { Name = "ឈុតកីឡា", AgeGroup = "Kids" }
            );
            await dbContext.SaveChangesAsync();
        }

        if (!await dbContext.Users.AnyAsync())
        {
            dbContext.Users.Add(new User
            {
                Username = "owner",
                PasswordHash = "owner123",
                Role = "Admin"
            });
            await dbContext.SaveChangesAsync();
        }

        if (await dbContext.Products.AnyAsync()) return;

        var categories = await dbContext.Categories.ToListAsync();
        var ageGroups = new[] { "Kids", "Teens", "Adults" };
        var unsplashClothingImages = new[]
        {
            "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80"
        };

        for (var i = 1; i <= 120; i++)
        {
            var priceUsd = Math.Round(12m + (i % 15) * 2.5m, 2);
            var category = categories[i % categories.Count];

            dbContext.Products.Add(new Product
            {
                Name = $"ផលិតផល #{i}",
                KhmerDescription = $"{category.Name} គុណភាពខ្ពស់ សម្រាប់ {ageGroups[i % ageGroups.Length]}",
                AgeCategory = ageGroups[i % ageGroups.Length],
                CategoryId = category.Id,
                ImageUrl = unsplashClothingImages[i % unsplashClothingImages.Length],
                PriceUsd = priceUsd,
                PriceKhr = Math.Round(priceUsd * 4100m, 0),
                Stock = 15 + (i % 20)
            });
        }

        await dbContext.SaveChangesAsync();
    }
}
