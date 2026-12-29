using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace OtoMeMoApi.Migrations;

/// <inheritdoc />
public partial class _20261229011954_AddRomanizedTitle : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AddColumn<string>(
            name: "RomanizedTitle",
            table: "Games",
            type: "text",
            nullable: true);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropColumn(
            name: "RomanizedTitle",
            table: "Games");
    }
}
