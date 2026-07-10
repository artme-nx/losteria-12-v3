import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Cover } from "@/components/sections/cover";
import { Manifesto } from "@/components/sections/manifesto";
import { AddressTwelve } from "@/components/sections/address-twelve";
import { MenuList } from "@/components/sections/menu-list";
import { Numbers } from "@/components/sections/numbers";
import { Location } from "@/components/sections/location";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Cover />
        <Manifesto />
        <AddressTwelve />
        <MenuList />
        <Numbers />
        <Location />
      </main>
      <SiteFooter />
    </>
  );
}
