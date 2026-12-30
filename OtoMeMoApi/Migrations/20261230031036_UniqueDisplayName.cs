using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace OtoMeMoApi.Migrations;

/// <inheritdoc />
public partial class _20261230031036_UniqueDisplayName : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AlterDatabase()
            .Annotation("Npgsql:PostgresExtension:citext", ",,");

        migrationBuilder.AlterColumn<string>(
            name: "DisplayName",
            table: "AspNetUsers",
            type: "citext",
            nullable: true,
            oldClrType: typeof(string),
            oldType: "text",
            oldNullable: true);

        migrationBuilder.CreateIndex(
            name: "IX_AspNetUsers_DisplayName",
            table: "AspNetUsers",
            column: "DisplayName",
            unique: true);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropIndex(
            name: "IX_AspNetUsers_DisplayName",
            table: "AspNetUsers");

        migrationBuilder.AlterDatabase()
            .OldAnnotation("Npgsql:PostgresExtension:citext", ",,");

        migrationBuilder.AlterColumn<string>(
            name: "DisplayName",
            table: "AspNetUsers",
            type: "text",
            nullable: true,
            oldClrType: typeof(string),
            oldType: "citext",
            oldNullable: true);
    }
}
