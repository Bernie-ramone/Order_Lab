using System.Collections.Concurrent;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();

var orders = new ConcurrentDictionary<Guid, Order>();

app.Map("/orders", (CreateOrder request) =>
{
    if (string.IsNullOrWhiteSpace(request.Product))
        return Results.BadRequest("Product is required");

    var order = new Order(Guid.NewGuid(), request.Product.Trim());
    orders[order.Id] = order;

    return Results.Created($"/orders/{order.Id}", order);
});


app.Map("/orders/{id:guid}", (Guid id) => 
    orders.TryGetValue(id, out var order)
        ? Results.Ok(order)
        : Results.NotFound());

app.Run();

record CreateOrder(string Product);
record Order(Guid Id, string Product);