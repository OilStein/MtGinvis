using Microsoft.EntityFrameworkCore;

public sealed class InventoryDb(DbContextOptions<InventoryDb> options) : DbContext(options);
