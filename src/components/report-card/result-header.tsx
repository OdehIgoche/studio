import { Icons } from "@/components/icons";

export function ResultHeader() {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between pb-4 border-b gap-4 text-center sm:text-left">
      <div className="flex items-center gap-4">
        <Icons.logo className="size-16 text-primary" />
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-headline text-primary">Angus Fraser College Makurdi</h1>
          <p className="text-muted-foreground">End of Term Report Card</p>
        </div>
      </div>
      <div className="text-right text-xs sm:text-sm">
         <p className="font-semibold">PMB 123, Ankpa Road</p>
         <p>Makurdi, Benue State</p>
         <p>www.angusfraser.edu.ng</p>
      </div>
    </div>
  );
}
