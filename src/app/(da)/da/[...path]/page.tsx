import { localRoute } from "@/views/LocalRoute";

// Alle undersidene på dette språket. Adressene står i src/lib/routes.ts.
// dynamicParams = true: ukjente adresser kommer fram til siden, som svarer med notFound(), så 404-siden
// vises på riktig språk (med false ville Next vist den tospråklige global-not-found).
const route = localRoute("da");

export const dynamicParams = true;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
