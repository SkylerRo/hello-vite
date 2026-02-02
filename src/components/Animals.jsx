import { data } from '../Util/constants.js'

function Animals({ selectedAnimal }) {
    const animal = data.find((item) => {
        return item.animal == selectedAnimal
    })

    if (!animal) {
        return <img src="/assets/notfound.jpg" alt="not found" />
    } else {
        return <img src={animal.image} alt={animal.animal} />
    }
}

export default Animals