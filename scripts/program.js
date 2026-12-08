// Загружаем информацию об образовательной программе и людях
fetch('./data/people.json')
  .then((response) => response.json())
  .then((data) => {
    console.log(data);

    // Находим блок для информации об образовательной программе
    const programNode = document.querySelector('#program_info');

    // Выводим информацию об образовательной программе
    programNode.innerHTML = `
      <div class="card w-100 mb-4">
        <div class="card-body">

          <h2 class="card-title">
            ${data.educational_program.title}
          </h2>

          <p class="card-text">
            ${data.educational_program.description}
          </p>

          <a
            href="${data.educational_program.website_url}"
            target="_blank"
            class="btn btn-primary"
          >
            Сайт образовательной программы
          </a>

        </div>
      </div>
    `;

    // Собираем информацию о людях в массив
    const people = [
      {
        ...data.student,
        role: 'Студент',
      },
      {
        ...data.programme_head,
        role: 'Руководитель образовательной программы',
      },
      {
        ...data.programme_manager,
        role: 'Менеджер образовательной программы',
      },
    ];

    // Находим блок для карточек людей
    const peopleNode = document.querySelector('#node_for_insert');

    // Создаём карточки людей
    peopleNode.innerHTML = people
      .map(
        (person) => `
        <div class="card" style="width: 18rem;">

          <!-- Изображение -->
          <div class="bg-light text-center">
            <img
              src="${person.photo || './img/no_photo.png'}"
              alt="${person.full_name}"
              class="w-100"
              style="height: 200px; object-fit: contain;"
            />
          </div>

          <!-- Содержимое карточки -->
          <div class="card-body">

            <h5 class="card-title">
              ${person.full_name}
            </h5>

            <p class="card-text">
              ${person.role}
            </p>

            <p class="card-text">
              Электронная почта:
              <a href="mailto:${person.email}">
                ${person.email}
              </a>
            </p>

            ${
              person.control_1_url
                ? `<a href="${person.control_1_url}" target="_blank" class="btn btn-primary mb-2">
                    Контрольная работа 1
                   </a><br>`
                : ''
            }

            ${
              person.control_2_url
                ? `<a href="${person.control_2_url}" target="_blank" class="btn btn-primary mb-2">
                    Контрольная работа 2
                   </a><br>`
                : ''
            }

            ${
              person.page_url
                ? `<a href="${person.page_url}" target="_blank" class="btn btn-primary">
                    Страница на сайте ВШЭ
                   </a>`
                : ''
            }

          </div>
        </div>
      `
      )
      .join('');
  })

  // Обработка ошибок
  .catch((error) => {
    console.error('Не удалось загрузить информацию:', error);
  });
