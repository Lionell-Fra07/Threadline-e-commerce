using Microsoft.EntityFrameworkCore;
using Threadline.Api.Models;

namespace Threadline.Api.Data;

public class StoreDbContext(DbContextOptions<StoreDbContext> options) : DbContext(options)
{
    public DbSet<Product> Products => Set<Product>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Product>(entity =>
        {
            entity.Property(p => p.Name).HasMaxLength(120).IsRequired();
            entity.Property(p => p.Category).HasMaxLength(60).IsRequired();
            entity.Property(p => p.Price).HasPrecision(10, 2);
            entity.Property(p => p.ImageUrl).HasMaxLength(600);
        });
    }

    public static async Task SeedAsync(StoreDbContext db)
    {
        if (await db.Products.AnyAsync()) return;
        db.Products.AddRange(
            new Product { Name = "Essential Heavyweight Tee", Description = "Relaxed-fit cotton tee made for your everyday rotation.", Category = "T-Shirts", Price = 399m, ImageUrl = "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85", StockQuantity = 24, IsFeatured = true },
            new Product { Name = "Core Oversized Hoodie", Description = "Soft fleece hoodie with a clean oversized silhouette.", Category = "Hoodies", Price = 899m, ImageUrl = "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85", StockQuantity = 12, IsFeatured = true },
            new Product { Name = "Everyday Utility Jacket", Description = "A versatile lightweight layer with practical details.", Category = "Jackets", Price = 1299m, ImageUrl = "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85", StockQuantity = 8, IsFeatured = true },
            new Product { Name = "Relaxed Straight-Leg Denim", Description = "Easy-wearing denim with a timeless straight-leg fit.", Category = "Trousers", Price = 999m, ImageUrl = "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85", StockQuantity = 15 },
            new Product { Name = "Studio Graphic Tee", Description = "A statement graphic tee with a comfortable everyday fit.", Category = "T-Shirts", Price = 449m, ImageUrl = "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=85", StockQuantity = 20 },
            new Product { Name = "Minimal Zip Hoodie", Description = "A clean zip-through layer for cooler days.", Category = "Hoodies", Price = 949m, ImageUrl = "https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=900&q=85", StockQuantity = 10 },
            new Product { Name = "Canvas Overshirt", Description = "A structured overshirt that works as a light jacket.", Category = "Jackets", Price = 1099m, ImageUrl = "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85", StockQuantity = 6 },
            new Product { Name = "Everyday Cargo Pants", Description = "Relaxed cargo trousers with a functional modern shape.", Category = "Trousers", Price = 799m, ImageUrl = "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85", StockQuantity = 14 }
        );
        await db.SaveChangesAsync();
    }
}
