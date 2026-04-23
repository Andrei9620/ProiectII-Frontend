using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
//using Aplicatie.API.Data;
using Aplicatie.API.Models;
using ReteteInternationale.API.Data;

namespace Aplicatie.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class FavoriteController : ControllerBase
    {
        private readonly AplicatieDbContext _context;

        public FavoriteController(AplicatieDbContext context)
        {
            _context = context;
        }

        // GET: api/favorite
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var favorite = await _context.Favorite
                .Include(f => f.Utilizator)
                .Include(f => f.Reteta)
                .ToListAsync();

            return Ok(favorite);
        }

        // GET: api/favorite/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var favorit = await _context.Favorite
                .Include(f => f.Utilizator)
                .Include(f => f.Reteta)
                .FirstOrDefaultAsync(f => f.Id == id);

            if (favorit == null)
                return NotFound();

            return Ok(favorit);
        }

        // POST: api/favorite
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Favorite favorit)
        {
            favorit.Id = Guid.NewGuid();
            _context.Favorite.Add(favorit);
            await _context.SaveChangesAsync();

            return Ok(favorit);
        }

        // DELETE: api/favorite/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var favorit = await _context.Favorite.FindAsync(id);
            if (favorit == null)
                return NotFound();

            _context.Favorite.Remove(favorit);
            await _context.SaveChangesAsync();

            return Ok(favorit);
        }
    }
}
