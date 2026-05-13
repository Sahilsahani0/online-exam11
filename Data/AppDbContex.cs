using Microsoft.EntityFrameworkCore;
using OnlineExam.API.Models;

namespace OnlineExam.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(
            DbContextOptions<AppDbContext> options
        ) : base(options)
        {
        }

        // USERS TABLE
        public DbSet<User> Users { get; set; }

        // QUESTIONS TABLE
        public DbSet<Question> Questions { get; set; }
    }
}