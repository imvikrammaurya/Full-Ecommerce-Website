import Container from "@/components/common/Container";
import Logo from "../common/Logo";
import Searchbar from "./Searchbar";
import Offers from "./Offers";
import Deal from "./Deal";
import Carticon from "./Carticon";
import Account from "./Account";

function Header() {
  return (
    <header className="sticky top-0 py-5 bg-tech_dark text-tech_white/80 backdrop:blur-md z-50">
      <Container className="flex items-center justify-between gap-5">
        <div>
          {/* <p>MobileMenu</p> */}
          <Logo />
        </div>
        <div className="flex items-center gap-5 lg:flex-1">
          <Searchbar />
          <Offers />
          <Deal />
          <Carticon />
          <Account />
        </div>
      </Container>
    </header>
  );
}

export default Header;
