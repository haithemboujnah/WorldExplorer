using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace WorldExplorer.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddCountryNeighbors : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "CountryNeighbors",
                columns: table => new
                {
                    CountryId = table.Column<int>(type: "int", nullable: false),
                    NeighborId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CountryNeighbors", x => new { x.CountryId, x.NeighborId });
                    table.ForeignKey(
                        name: "FK_CountryNeighbors_Countries_CountryId",
                        column: x => x.CountryId,
                        principalTable: "Countries",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_CountryNeighbors_Countries_NeighborId",
                        column: x => x.NeighborId,
                        principalTable: "Countries",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(name: "CountryNeighbors");
        }
    }
}