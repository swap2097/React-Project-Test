import Accordian from "./components/accordian";
import RandomColor from "./components/random-color";
import StarRating from "./components/star-rating";
import ImageSlider from "./components/image-slider";
import LoadMoreData from "./components/load-more-data";
import TreeView from "./components/tree-view";
// import menus from "./components/tree-view/data";
import QRCodeGenerator from "./components/qr code-generator";
import LightDarkMode from "./components/light-dark mode";
import ScrollIndicator from "./components/scroll indicator";
import TabTest from "./components/custom-tabs/tab-test";
import ModelTest from "./components/custom-model-popup/model-test";
import GithubProfileFinder from "./components/github-profile-finder";
import SearchAutocomplete from "./components/search-autocomplete";
import TicTackToe from "./components/tic-tack-toe";
import FeatureFlagGlobalState from "./components/feature-flag/context";
import FeatureFlags from "./components/feature-flag";
import UseFetchHookTest from "./components/usw-fetch/test";
import UseOnclickOutsideTest from "./components/use-outside-click/test";
import UseWindowResizeTest from "./components/use-window-resize/test";
import ScrollToTopAndBottom from "./components/scroll-to-top-and-bottom";
import ScrollToSection from "./components/scroll-to-top-and-bottom/scroll-to-section";


export default function App() {
    return<>
    {/* <Accordian /> */}
    {/* <RandomColor /> */}
    {/* <StarRating /> */}
    {/* <ImageSlider url={"https://picsum.photos/v2/list"} 
    page= {"1"}
    limit={5} /> */}
    {/* <LoadMoreData /> */}
    {/* <TreeView menus={menus} /> */}
    {/* <QRCodeGenerator /> */}
    {/* <LightDarkMode /> */}
    {/* <ScrollIndicator url={"https://dummyjson.com/products?limit=100"} /> */}

    {/* <TabTest /> */}
    {/* <ModelTest /> */}
    {/* <GithubProfileFinder /> */}

    {/* <SearchAutocomplete /> */}
    {/* <TicTackToe /> */}
    {/* <FeatureFlagGlobalState>
        <FeatureFlags />
    </FeatureFlagGlobalState> */}

    {/* <UseFetchHookTest /> */}
    {/* <UseOnclickOutsideTest /> */}
    {/* <UseWindowResizeTest /> */}

    {/* <ScrollToTopAndBottom /> */}
    <ScrollToSection />
    </>
}