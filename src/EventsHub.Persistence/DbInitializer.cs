using EventsHub.Domain;

namespace EventsHub.Persistence;

public static class DbInitializer
{
    public static async Task SeedDataAsync(AppDbContext context)
    {
        if (context.Events.Any())
        {
            return;
        }

        var events = new List<Event>
        {
            new() {
                Title = "Feria Nacional de San Marcos 2027",
                Date = DateTime.UtcNow.AddMonths(5),
                Description = "El evento cultural y musical más importante de México en el Foro de las Estrellas con conciertos internacionales, palenque y vida nocturna.",
                Category = "music",
                City = "Aguascalientes",
                Venue = "Foro de las Estrellas, Isla San Marcos",
                Latitude = "21.8762",
                Longitude = "-102.3025"
            },
            new() {
                Title = "Festival de Calaveras: Desfile de Catrinas",
                Date = DateTime.UtcNow.AddMonths(-1),
                Description = "Homenaje monumental a José Guadalupe Posada con desfile de comparsas, altares tradicionales, pan de muerto y espectáculos pirotécnicos.",
                Category = "culture",
                City = "Aguascalientes",
                Venue = "Isla San Marcos y Centro Histórico",
                Latitude = "21.8798",
                Longitude = "-102.2960"
            },
            new() {
                Title = "Cata y Maridaje en Viñedos Santa Elena",
                Date = DateTime.UtcNow.AddMonths(1),
                Description = "Recorrido sensorial entre barricas de roble, degustación guiada de vinos hidrocálidos premiados, maridaje con quesos artesanales y atardecer.",
                Category = "drinks",
                City = "Aguascalientes",
                Venue = "Viñedos Santa Elena, Pabellón de Arteaga",
                Latitude = "22.1450",
                Longitude = "-102.2740"
            },
            new() {
                Title = "Gala Sinfónica de Otoño en Bellas Artes",
                Date = DateTime.UtcNow.AddMonths(-3),
                Description = "Magno concierto de gala de la Orquesta Sinfónica Nacional interpretando obras maestras del repertorio sinfónico mexicano e internacional.",
                Category = "culture",
                City = "Ciudad de México",
                Venue = "Palacio de Bellas Artes",
                Latitude = "19.4352",
                Longitude = "-99.1412"
            },
            new() {
                Title = "Sunset Electronic Sessions Tulum",
                Date = DateTime.UtcNow.AddMonths(2),
                Description = "Festival boutique de música electrónica y deep house frente al mar Caribe con DJs internacionales, arte inmersivo y mixología tropical.",
                Category = "music",
                City = "Tulum, Quintana Roo",
                Venue = "Playa Paraíso Beach Club",
                Latitude = "20.2114",
                Longitude = "-87.4287"
            },
            new() {
                Title = "Festival Cervantino: Noche Callejera y Teatro",
                Date = DateTime.UtcNow.AddMonths(-2),
                Description = "El festival de artes escénicas más emblemático de América Latina con callejoneadas coloniales, teatro callejero y recitales de cámara.",
                Category = "culture",
                City = "Guanajuato, Guanajuato",
                Venue = "Teatro Juárez y Callejón del Beso",
                Latitude = "21.0190",
                Longitude = "-101.2574"
            },
            new() {
                Title = "Festival del Mezcal y Cocina de Humo",
                Date = DateTime.UtcNow.AddMonths(3),
                Description = "Experiencia culinaria con maestros mezcaleros oaxaqueños, asados campestres, tlayudas tradicionales y sones istmeños en vivo.",
                Category = "food",
                City = "Oaxaca de Juárez",
                Venue = "Plaza de la Danza",
                Latitude = "17.0608",
                Longitude = "-96.7256"
            },
            new() {
                Title = "Muestra Internacional de Cine al Aire Libre",
                Date = DateTime.UtcNow.AddMonths(4),
                Description = "Proyección bajo las estrellas de películas de autor y documentales premiados, con panel de directores invitados y coctelería temática.",
                Category = "film",
                City = "Ciudad de México",
                Venue = "Foro al Aire Libre, Cineteca Nacional",
                Latitude = "19.3601",
                Longitude = "-99.1645"
            },
            new() {
                Title = "Amanecer en Globo sobre Teotihuacán",
                Date = DateTime.UtcNow.AddMonths(-4),
                Description = "Vuelo panorámico en globo aerostático sobre la Pirámide del Sol y de la Luna, brindis con vino espumoso y recorrido arqueológico guiado.",
                Category = "travel",
                City = "San Juan Teotihuacán, Estado de México",
                Venue = "Globopuerto y Calzada de los Muertos",
                Latitude = "19.6925",
                Longitude = "-98.8438"
            },
            new() {
                Title = "Ruta Gastronómica del Taco y la Birria",
                Date = DateTime.UtcNow.AddMonths(6),
                Description = "Recorrido culinario degustando las recetas legendarias de birria tapatía tatemada y tacos de asador, maridados con cerveza artesanal local.",
                Category = "food",
                City = "Guadalajara, Jalisco",
                Venue = "Barrio de las Nueve Esquinas",
                Latitude = "20.6720",
                Longitude = "-103.3520"
            }
        };

        context.Events.AddRange(events);

        await context.SaveChangesAsync();
    }
}
