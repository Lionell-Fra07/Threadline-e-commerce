using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Threadline.Api.Data;
using Threadline.Api.Models;

namespace Threadline.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController(StoreDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Product>>> GetProducts(
        [FromQuery] string? category, [FromQuery] string? search)
    {
        var query = db.Products.AsNoTracking().AsQueryable();
        if (!string.IsNullOrWhiteSpace(category) && category != "All")
            query = query.Where(p => p.Category == category);
        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.Trim();
            query = query.Where(p => EF.Functions.Like(p.Name, $"%{term}%") ||
                                     EF.Functions.Like(p.Description, $"%{term}%"));
        }
        return Ok(await query.OrderByDescending(p => p.IsFeatured).ThenBy(p => p.Name).ToListAsync());
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Product>> GetProduct(int id)
    {
        var product = await db.Products.AsNoTracking().FirstOrDefaultAsync(p => p.Id == id);
        return product is null ? NotFound() : Ok(product);
    }
}
