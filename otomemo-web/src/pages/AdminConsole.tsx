import AddGameForm from "../components/AddGameForm";

export default function AdminConsole() {
  return (
    <>
      <h1>Welcome to the Admin Console.</h1>
      <p>
        Admins and Managers can use this panel to manage games in the catalog.
      </p>
      <AddGameForm />
    </>
  );
}
