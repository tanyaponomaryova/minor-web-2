// Запрашиваем и загружаем данные о товарах из файла shop.json.
fetch('./data/cat_products.json')
  .then((response) => response.json())
  // Параметр data — массив объектов-товаров (сейчас в shop.json их 11),
  .then((data) => {
    console.log(data);

    // Находим фрагмент на странице cat_products.html, в который нужно добавить товары.
    document.querySelector('#node_for_insert').innerHTML = data
      .map(
        (product) => `
        <div class="card" style="width: 18rem;">

            <!-- Изображение -->
            <div class="bg-light text-center">
                <img
                    src="${product.img}"
                    alt="${product.name}"
                    class="w-100"
                    style="height: 200px; object-fit: contain;"
                />
            </div>

            <!-- Содержимое карточки -->
            <div class="card-body">

                <h5 class="card-title">
                    ${product.name}
                </h5>

                <p class="card-text">
                    Производитель: ${product.producer}
                </p>

                <p class="card-text">
                    ⭐ Рейтинг: ${product.rating} / 5
                </p>

            </div>
        </div>
      `
      )
      // Объединяем массив шаблонов и убираем запятые.
      .join('');
  })
  // Если загрузить файл или обработать данные не удалось, выводим ошибку в консоль.
  .catch((error) => console.error('Не удалось загрузить товары:', error));
