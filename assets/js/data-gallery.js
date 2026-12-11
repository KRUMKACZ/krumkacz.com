const blocks = [
    {
        id: '0',
        name: 'Classic',
        size: '43 x 47 x 10',
        material: 'Genuine Leather',
        manufacturer: 'Polish - Krumkacz',
        subtitle: 'HandMade',
        price: '150',
        waluta: 'PLN'
    },
    {
        id: '1',
        name: 'Classic 2',
        size: '45 x 25 x 23',
        material: 'Genuine Leather',
        manufacturer: 'Polish - Krumkacz',
        subtitle: 'HandMade',
        price: '870',
        waluta: 'PLN'
    },
    {
        id: '2',
        name: 'Classic 3',
        size: '45 x 25 x 23',
        material: 'Genuine Leather',
        manufacturer: 'Polish - Krumkacz',
        subtitle: 'HandMade',
        price: '150',
        waluta: 'PLN'
    },
    {
        id: '3',
        name: 'Classic Shopper',
        size: '45 x 25 x 23',
        material: 'Genuine Leather',
        manufacturer: 'Polish - Krumkacz',
        subtitle: 'HandMade',
        price: '550',
        waluta: 'PLN'
    },
    {
        id: '4',
        name: 'Classic Shopper',
        size: '20 x 10 x 5',
        material: 'Genuine Leather',
        manufacturer: 'Polish - Krumkacz',
        subtitle: 'HandMade',
        price: '550',
        waluta: 'PLN'
    },
    {
        id: '5',
        name: 'Classic shopper',
        size: '120 x 5 x 0.5',
        material: 'Genuine Leather',
        manufacturer: 'Polish - Krumkacz',
        subtitle: 'HandMade',
        price: '260',
        waluta: 'PLN'
    },
    {
        id: '6',
        name: 'Denim belt',
        size: '120 x 5 x 0.5',
        material: 'Genuine Leather',
        manufacturer: 'Polish - Krumkacz',
        subtitle: 'HandMade',
        price: '260',
        waluta: 'PLN'
    },
    {
        id: '7',
        name: 'Bag',
        size: '120 x 5 x 0.5',
        material: 'Genuine Leather',
        manufacturer: 'Polish - Krumkacz',
        subtitle: 'HandMade',
        price: '260',
        waluta: 'PLN'
    }
]


const galleryItems = document.querySelectorAll(".gallery__item");
const galleryCards = [];
galleryItems.forEach((item) => {
    const data = blocks.find((block) => block.id === item.dataset.itemid);
    const card = item.closest(".gallery__block");
    const details = card?.querySelector(".data_collection");
    if (!data || !details) return;
    details.id = "product-details-" + data.id;
    item.setAttribute("aria-controls", details.id);
    item.setAttribute("aria-label", data.name);
    const fields = [
        ["name", "NAME: ", data.name],
        ["size", "SIZE: ", data.size],
        ["material", "MATERIAL: ", data.material],
        ["manufacturer", "BRANDNAME: ", data.manufacturer],
        ["subtitle", "Description: ", data.subtitle],
        ["price", "PRICE: ", data.price + " " + data.waluta]
    ];
    fields.forEach(([className, label, value]) => {
        const row = document.createElement("div");
        row.className = className;
        const bold = document.createElement("b");
        bold.textContent = label;
        row.append(bold, document.createTextNode(value));
        details.append(row);
    });
    const setOpen = (open) => {
        card.classList.toggle("is-open", open);
        item.setAttribute("aria-expanded", String(open));
    };
    galleryCards.push({ card, setOpen });
    const activate = () => {
        const open = !card.classList.contains("is-open");
        galleryCards.forEach((entry) => entry.setOpen(false));
        setOpen(open);
    };
    item.addEventListener("click", activate);
    item.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            activate();
        } else if (event.key === "Escape") {
            setOpen(false);
            item.blur();
        }
    });
    const measure = () => {
        const offset = Math.min(card.clientHeight * 0.4, Math.max(0, card.clientHeight - details.offsetHeight));
        card.style.setProperty("--gallery-offset", "-" + offset + "px");
    };
    if ("ResizeObserver" in window) {
        const observer = new ResizeObserver(measure);
        observer.observe(card);
        observer.observe(details);
    }
    measure();
});
