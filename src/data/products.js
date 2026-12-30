// Every product on the site comes from this list: home page, product list,
// product page and cart. To add one:
//   1. add an entry here (with its photos)
//   2. add its texts under productCatalog.<key> in src/i18n.js, both languages
import thermoPhoto from "../assets/mazbootaThermoXProduct.jpg";
import bathroomPhoto from "../assets/mainThermoX4.jpg";
import studioPhoto from "../assets/mainThermoX5.jpg";
import installationDiagram from "../assets/installation-diagram.jpg";
// Gas Guard One: real photos (front, box contents, angle, back label, battery cable, fitted in a heater)
import ggHero from "../assets/gas-guard-hero.jpg";
import ggFront from "../assets/gas-guard-front.jpg";
import ggContents from "../assets/gas-guard-contents.jpg";
import ggAngle from "../assets/gas-guard-angle.jpg";
import ggBack from "../assets/gas-guard-back.jpg";
import ggCable from "../assets/gas-guard-battery-cable.jpg";
import ggInstalled from "../assets/gas-guard-installed.jpg";
// Shock Guard: the piece alone (main), then fitted under a heater
import insulatorMain from "../assets/shock-guard-main.jpg";
import insulatorPhoto from "../assets/shock-guard.jpg";

// Small versions for the gallery strip under the product photo
import thermoPhotoThumb from "../assets/thumbs/mazbootaThermoXProduct.jpg";
import bathroomPhotoThumb from "../assets/thumbs/mainThermoX4.jpg";
import studioPhotoThumb from "../assets/thumbs/mainThermoX5.jpg";
import installationDiagramThumb from "../assets/thumbs/installation-diagram.jpg";
import ggHeroThumb from "../assets/thumbs/gas-guard-hero.jpg";
import ggFrontThumb from "../assets/thumbs/gas-guard-front.jpg";
import ggContentsThumb from "../assets/thumbs/gas-guard-contents.jpg";
import ggAngleThumb from "../assets/thumbs/gas-guard-angle.jpg";
import ggBackThumb from "../assets/thumbs/gas-guard-back.jpg";
import ggCableThumb from "../assets/thumbs/gas-guard-battery-cable.jpg";
import ggInstalledThumb from "../assets/thumbs/gas-guard-installed.jpg";
import insulatorMainThumb from "../assets/thumbs/shock-guard-main.jpg";
import insulatorPhotoThumb from "../assets/thumbs/shock-guard.jpg";
const THUMBS = {
  [thermoPhoto]: thermoPhotoThumb,
  [bathroomPhoto]: bathroomPhotoThumb,
  [studioPhoto]: studioPhotoThumb,
  [installationDiagram]: installationDiagramThumb,
  [ggHero]: ggHeroThumb,
  [ggFront]: ggFrontThumb,
  [ggContents]: ggContentsThumb,
  [ggAngle]: ggAngleThumb,
  [ggBack]: ggBackThumb,
  [ggCable]: ggCableThumb,
  [ggInstalled]: ggInstalledThumb,
  [insulatorMain]: insulatorMainThumb,
  [insulatorPhoto]: insulatorPhotoThumb,
};
export const thumbOf = (src) => THUMBS[src] ?? src;

export const PRODUCTS = [
  {
    id: 1,
    key: "smartThermometerPro",
    price: 975,
    originalPrice: 1500,
    rating: 4.9,
    reviews: 127,
    battery: false,
    outOfStock: true,
    image: thermoPhoto,
    images: [thermoPhoto, bathroomPhoto, studioPhoto, installationDiagram],
    highlights: ["selfPoweredDetail", "realTimeMonitoringDetail", "safetyAlertsDetail", "showerTimerDetail"],
  },
  {
    id: 2,
    key: "smartThermoB",
    price: 450,
    originalPrice: 800,
    rating: 4.8,
    reviews: 64,
    battery: true,
    outOfStock: true,
    image: thermoPhoto,
    images: [thermoPhoto, bathroomPhoto, studioPhoto, installationDiagram],
    highlights: ["realTimeMonitoringDetail", "safetyAlertsDetail", "showerTimerDetail", "easyInstallationDetail"],
  },
  {
    id: 3,
    key: "gasGuard",
    // ownTexts: all page texts are under productCatalog.<key>
    ownTexts: true,
    price: 1499,
    originalPrice: 2250,
    battery: false,
    outOfStock: false,
    image: ggHero,
    images: [ggHero, ggFront, ggContents, ggAngle, ggBack, ggCable, ggInstalled],
    highlights: [],
  },
  {
    id: 4,
    key: "heaterInsulator",
    ownTexts: true,
    noWarranty: true, // remove once the warranty period is decided
    price: 200,
    originalPrice: 265,
    battery: false,
    outOfStock: false,
    image: insulatorMain,
    images: [insulatorMain, insulatorPhoto],
    highlights: [],
  },
];

export const availableFirst = [...PRODUCTS].sort((a, b) => a.outOfStock - b.outOfStock);

export const findProduct = (id) => PRODUCTS.find((p) => String(p.id) === String(id));

export const discountPercent = ({ price, originalPrice }) =>
  price && originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : null;
