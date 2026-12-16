using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<InventoryDb>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("Inventory")));
var app = builder.Build();

if (app.Configuration.GetValue<bool>("MigrateOnStartup"))
{
    await using var scope = app.Services.CreateAsyncScope();
    var db = scope.ServiceProvider.GetRequiredService<InventoryDb>();
    await db.Database.MigrateAsync();
}

app.UseDefaultFiles();
app.UseStaticFiles();
app.MapGet("/api/health", async (InventoryDb db, CancellationToken cancellation) =>
{
    if (!await db.Database.CanConnectAsync(cancellation) ||
        (await db.Database.GetPendingMigrationsAsync(cancellation)).Any())
    {
        return Results.StatusCode(StatusCodes.Status503ServiceUnavailable);
    }

    return Results.Ok(new { status = "ready" });
});
app.Run();
