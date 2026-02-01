import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store";
import { heroes } from "../../constants";
import { v4 } from "uuid";
import { changeHero } from "../../store/redux/heroSlice";
import type { IHero } from "../../store/types";
import hoverSound from "/audio/hover-4.mp3";
import clickSound from "/audio/click-4.mp3";
import useSound from "use-sound";

const Dream = () => {
    const dispatch: AppDispatch = useDispatch();
    const { mainHeroId } = useSelector(
        (state: RootState) => state.heroesManager,
    );
    const mainHeroInfo = heroes.find((e) => e.id === mainHeroId);
    const setHero = (hero: IHero) => {
        dispatch(changeHero(hero));
    };
    const [play] = useSound(hoverSound);
    const [click] = useSound(clickSound);
    const result = heroes.map((e) => {
        return (
            e.name !== mainHeroInfo!.name && (
                <div
                    key={v4()}
                    className="dream-item"
                    onClick={() => {
                        setHero(e);
                    }}
                    onMouseDown={click}
                    onMouseEnter={play}
                >
                    <img
                        src={`/src/assets/images/heroes/friend${e.id}.jpg`}
                        alt={e.name}
                    />
                    <div className="dream-item-info">
                        {e.name}
                    </div>
                </div>
            )
        );
    });

    return (
        <section className="dream-team-section">
            <h2>Dream team</h2>
            <div className="dream-team">{result}</div>
            <audio id="hover" src="/audio/hover-4.mp3"></audio>
        </section>
    );
};

export default Dream;
