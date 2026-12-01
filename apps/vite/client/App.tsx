import { ThemeProvider } from "next-themes"
import { BrowserRouter, Route, Routes } from "./lib/router"
import Index from "./pages/Index"
import Politicas from "./pages/Politicas"
import Preguntas from "./pages/Preguntas"
import NotFound from "./pages/NotFound"
import { CartProvider } from "./lib/cart"
import { CartDrawer } from "./components/CartDrawer"

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <CartProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/politicas" element={<Politicas />} />
          <Route path="/preguntas" element={<Preguntas />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <CartDrawer />
      </BrowserRouter>
      </CartProvider>
    </ThemeProvider>
  )
}
