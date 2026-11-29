using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace WorldExplorer.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddCountryEnrichedInfo : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<long>(
                name: "Area",
                table: "Countries",
                type: "bigint",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Code2",
                table: "Countries",
                type: "longtext",
                nullable: false)
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AddColumn<string>(
                name: "Culture",
                table: "Countries",
                type: "longtext",
                nullable: true)
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AddColumn<string>(
                name: "FaunaFlora",
                table: "Countries",
                type: "longtext",
                nullable: true)
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AddColumn<string>(
                name: "FlagImageUrl",
                table: "Countries",
                type: "longtext",
                nullable: true)
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AddColumn<string>(
                name: "FunFacts",
                table: "Countries",
                type: "longtext",
                nullable: true)
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AddColumn<string>(
                name: "Gastronomy",
                table: "Countries",
                type: "longtext",
                nullable: true)
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AddColumn<string>(
                name: "Localization",
                table: "Countries",
                type: "longtext",
                nullable: true)
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AddColumn<long>(
                name: "Population",
                table: "Countries",
                type: "bigint",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Area",
                table: "Countries");

            migrationBuilder.DropColumn(
                name: "Code2",
                table: "Countries");

            migrationBuilder.DropColumn(
                name: "Culture",
                table: "Countries");

            migrationBuilder.DropColumn(
                name: "FaunaFlora",
                table: "Countries");

            migrationBuilder.DropColumn(
                name: "FlagImageUrl",
                table: "Countries");

            migrationBuilder.DropColumn(
                name: "FunFacts",
                table: "Countries");

            migrationBuilder.DropColumn(
                name: "Gastronomy",
                table: "Countries");

            migrationBuilder.DropColumn(
                name: "Localization",
                table: "Countries");

            migrationBuilder.DropColumn(
                name: "Population",
                table: "Countries");
        }
    }
}
