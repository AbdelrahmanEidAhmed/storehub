import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch, Router as WouterRouter } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider } from "./contexts/AuthContext";
import { CartProvider } from "./contexts/CartContext";
import { NotificationProvider } from "./contexts/NotificationContext";
import PrivateRoute from "./components/common/PrivateRoute";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";

// Pages
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import CustomerDashboard from "./pages/CustomerDashboard";
import VendorDashboard from "./pages/VendorDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Switch>
          {/* Public Routes */}
          <Route path={"/?"} component={Home} />
          <Route path={"/products"} component={Products} />
          <Route path={"/products/:id"} component={ProductDetail} />
          <Route path={"/login"} component={Login} />
          <Route path={"/register"} component={Register} />
          
          {/* Customer Routes */}
          <Route path={"/cart"} component={() => (
            <PrivateRoute requiredRole="customer">
              <Cart />
            </PrivateRoute>
          )} />
          <Route path={"/customer/dashboard"} component={() => (
            <PrivateRoute requiredRole="customer">
              <CustomerDashboard />
            </PrivateRoute>
          )} />
          
          {/* Vendor Routes */}
          <Route path={"/vendor/dashboard"} component={() => (
            <PrivateRoute requiredRole="vendor">
              <VendorDashboard />
            </PrivateRoute>
          )} />
          
          {/* Admin Routes */}
          <Route path={"/admin/dashboard"} component={() => (
            <PrivateRoute requiredRole="admin">
              <AdminDashboard />
            </PrivateRoute>
          )} />
          
          {/* 404 */}
          <Route path={"/404"} component={NotFound} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  // Get the base path from the homepage URL in package.json or use the repository name
  const base = "/storehub";

  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <AuthProvider>
          <CartProvider>
            <NotificationProvider>
              <WouterRouter base={base}>
                <TooltipProvider>
                  <Toaster />
                  <Router />
                </TooltipProvider>
              </WouterRouter>
            </NotificationProvider>
          </CartProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
