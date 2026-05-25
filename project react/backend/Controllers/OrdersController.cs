using ClothingStore.Api.Data;
using ClothingStore.Api.Models.Dtos;
using ClothingStore.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ClothingStore.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrdersController(ApplicationDbContext dbContext) : ControllerBase
{
    [HttpGet]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<IEnumerable<Order>>> GetAll()
    {
        var orders = await dbContext.Orders
            .Include(o => o.Items)
            .OrderByDescending(o => o.CreatedAt)
            .ToListAsync();
        return Ok(orders);
    }

    [HttpPost]
    public async Task<ActionResult<Order>> Create(CheckoutRequestDto request)
    {
        if (request.Items.Count == 0) return BadRequest(new { message = "Order មិនមានទំនិញ" });

        var productIds = request.Items.Select(i => i.ProductId).Distinct().ToList();
        var products = await dbContext.Products.Where(p => productIds.Contains(p.Id)).ToListAsync();
        if (products.Count != productIds.Count) return BadRequest(new { message = "មានផលិតផលមិនត្រឹមត្រូវ" });

        var order = new Order
        {
            CustomerName = request.CustomerName,
            Contact = request.Contact,
            Items = new List<OrderItem>(),
            TotalUsd = 0
        };

        foreach (var item in request.Items)
        {
            var product = products.First(p => p.Id == item.ProductId);
            if (product.Stock < item.Quantity)
            {
                return BadRequest(new { message = $"ស្តុកមិនគ្រប់គ្រាន់សម្រាប់ {product.Name}" });
            }

            product.Stock -= item.Quantity;
            order.Items.Add(new OrderItem
            {
                ProductId = product.Id,
                ProductName = product.Name,
                Quantity = item.Quantity,
                PriceUsd = product.PriceUsd
            });
            order.TotalUsd += product.PriceUsd * item.Quantity;
        }

        order.CreatedAt = DateTime.UtcNow;
        dbContext.Orders.Add(order);
        await dbContext.SaveChangesAsync();
        return CreatedAtAction(nameof(GetAll), new { id = order.Id }, order);
    }
}
