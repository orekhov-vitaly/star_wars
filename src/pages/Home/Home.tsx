import { useSelector } from "react-redux";
import Dream from "../../components/Dream/Dream";
import FarGalaxy from "../../components/FarGalaxy/FarGalaxy";
import Hero from "../../components/Hero/Hero";
import type { RootState } from "../../store/store";
import { heroes } from "../../constants";

const Home = () => {
    const { mainHeroId } = useSelector(
        (state: RootState) => state.heroesManager,
    );
    const mainHeroInfo = heroes.find((e) => e.id === mainHeroId);
    
    return (
        <>
            <FarGalaxy />
            <h1 className="main-hero-name">{mainHeroInfo!.name}</h1>
            <div className="home">
                <Hero />
                <Dream />
            </div>
        </>
    );
};

export default Home;
