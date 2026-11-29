using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace WorldExplorer.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddQuizMetadataToProgress : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "BestStarsEarned",
                table: "UserCountryProgress",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "LastQuizTotal",
                table: "UserCountryProgress",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "LastStarsEarned",
                table: "UserCountryProgress",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "LastTimeSpentSeconds",
                table: "UserCountryProgress",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "BestStarsEarned",
                table: "UserCountryProgress");

            migrationBuilder.DropColumn(
                name: "LastQuizTotal",
                table: "UserCountryProgress");

            migrationBuilder.DropColumn(
                name: "LastStarsEarned",
                table: "UserCountryProgress");

            migrationBuilder.DropColumn(
                name: "LastTimeSpentSeconds",
                table: "UserCountryProgress");
        }
    }
}
