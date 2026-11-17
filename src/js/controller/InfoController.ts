import BaseController from "./BaseController";
import {Websocket} from "websocket-ts";

export default class InfoController extends BaseController {
    async handleGameUpdate(websocket: Websocket, data: any) {
        const gameInfoElements = this.element.querySelectorAll('[data-info]') as NodeListOf<HTMLElement>;

        gameInfoElements.forEach(element => {
            switch (element.dataset.info) {
                case 'game':
                    element.innerHTML = data.game_name
                    break
                case 'cover': {
                    // Category library cover (box art), shipped with every game update.
                    const cover = String(data.media?.cover ?? '').trim()
                    element.classList.toggle('info-empty', !cover)

                    if (element instanceof HTMLImageElement) {
                        if (cover) element.src = cover
                        else element.removeAttribute('src')
                    } else {
                        element.style.backgroundImage = cover ? `url("${cover}")` : ''
                    }
                    break
                }
            }
        })
    }
}