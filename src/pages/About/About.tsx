import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store";
import { heroes } from "../../constants";
import { useEffect } from "react";
import { fetchHeroInfo } from "../../store/redux/heroSlice";

const About = () => {
    const dispatch: AppDispatch = useDispatch();
    const { mainHeroId, mainHeroInfo } = useSelector(
        (state: RootState) => state.heroesManager,
    );
    
    const mainHeroConstantInfo = heroes.find((e) => e.id === mainHeroId);

    useEffect(() => {
        dispatch(fetchHeroInfo(mainHeroConstantInfo!.name));
    }, []);

    return (
        <div className="about-page">
            <div className="hero-description">
                <p className="name">{mainHeroConstantInfo!.name}</p>
                <p className="description">{mainHeroConstantInfo!.description}</p>
            </div>
            <div className="hero-avatar">
                <img
                    src={`/src/assets/images/heroes/main${mainHeroConstantInfo!.id}.png`}
                    alt={mainHeroConstantInfo!.name}
                />
            </div>
            <div className="hero-info">
                <div>
                    <p className="label">Gender:</p>
                    <p className="content">{mainHeroInfo.gender}</p>
                </div>
                <div>
                    <p className="label">Height:</p>
                    <p className="content">{mainHeroInfo.height}</p>
                </div>
                <div>
                    <p className="label">Mass:</p>
                    <p className="content">{mainHeroInfo.mass}</p>
                </div>
                <div>
                    <p className="label">Heir color:</p>
                    <p className="content">{mainHeroInfo.hair_color}</p>
                </div>
                <div>
                    <p className="label">Skin color:</p>
                    <p className="content">{mainHeroInfo.skin_color}</p>
                </div>
                <div>
                    <p className="label">Eye color:</p>
                    <p className="content">{mainHeroInfo.eye_color}</p>
                </div>
                <div>
                    <p className="label">Birth year:</p>
                    <p className="content">{mainHeroInfo.birth_year}</p>
                </div>
            </div>
        </div>
    );
};

export default About;
