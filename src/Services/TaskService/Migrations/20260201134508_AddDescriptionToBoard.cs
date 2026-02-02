using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Workly.Tasks.API.Migrations
{
    /// <inheritdoc />
    public partial class AddDescriptionToBoard : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Description",
                table: "Boards",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Description",
                table: "Boards");
        }
    }
}
