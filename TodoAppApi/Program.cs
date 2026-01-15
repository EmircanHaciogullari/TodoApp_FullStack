using TodoAppApi.Data;
using Microsoft.EntityFrameworkCore;
using Npgsql;
using Microsoft.AspNetCore.Cors.Infrastructure; // CORS için bu da gereklidir

// --- Diğer Global Değişkenler ve Kodlar Buraya Gelir ---
var MyAllowSpecificOrigins = "_myAllowSpecificOrigins";

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
builder.Services.AddCors(options =>
{
    options.AddPolicy(name: MyAllowSpecificOrigins,
        policy =>
        {
            policy.AllowAnyOrigin() 
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});
// Veritabanı bağlantı dizesini appsettings.json dosyasından alıyoruz
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

// PostgreSQL ve EF Core servisini ekleme
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(connectionString));
//builder.Services.AddOpenApi();

var app = builder.Build();
app.UseCors(MyAllowSpecificOrigins);
// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
 //   app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
