import AppNavigator from "./app/AppNavigator";
import { FavoritesProvider } from "./app/context/FavoritesContext";

export default function App() {
  return (
    <FavoritesProvider>
      <AppNavigator />
    </FavoritesProvider>
  );
}
