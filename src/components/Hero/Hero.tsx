import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { heroes } from "../../constants";

const Hero = () => {
    const { mainHeroId } = useSelector(
        (state: RootState) => state.heroesManager,
    );
    const mainHeroInfo = heroes.find((e) => e.id === mainHeroId);

    return (
        <section className="hero">
            <img src={`/src/assets/images/heroes/friend${mainHeroInfo!.id}.jpg`} alt={mainHeroInfo!.name} />
        </section>
    );
};

export default Hero;
