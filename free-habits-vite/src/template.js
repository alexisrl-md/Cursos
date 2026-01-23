export function renderApp() {
  return `
    <div class="container">
      <header>
        <h1>FreeHabits</h1>
      </header>

      <main>
        <section class="date-section">
          <div class="date-display">
            <span class="day-number" id="dayNumber">12</span>
            <span class="separator">/</span>
            <span class="month" id="monthName">Enero</span>
          </div>
          <p class="day-name" id="dayName">Lunes</p>
        </section>

        <section class="greeting">
          <p id="greetingText">Hola, Usuario</p>
        </section>

        <section class="daily-quote">
          <p id="savedQuote" class="quote-text">
            La fuerza no viene de la capacidad. Viene de la voluntad.
          </p>
        </section>

        <!-- Nueva Sección de Estadísticas (Mini Dashboard) -->
        <section class="stats-section">
          <div class="section-header">
            <h2>Resumen</h2>
          </div>
          <div class="stats-grid" id="statsDashboard">
            <!-- El contenido se llenará dinámicamente desde app.js -->
          </div>
        </section>

        <section class="habits-section">
          <div class="section-header">
            <h2>Tablero mensual</h2>
            <button class="btn-primary" id="openRegisterModal">Registrar</button>
            <button class="btn-primary" id="exportHabits">Exportar</button>
            <button class="btn-primary" id="filterModalBtn">Filtrar</button>
          </div>

          <div class="habits-table" id="habitsTable">
            <p class="empty-state">No hay hábitos. Haz clic en "Crear Hábito" para comenzar.</p>
          </div>
        </section>

        <section class="streaks-section" id="streaksSection">
          <div class="section-header">
            <h2>🔥 Rachas actuales</h2>
          </div>
          <div class="streaks-container" id="streaksContainer">
            <p class="empty-state">Las rachas aparecerán aquí cuando registres hábitos.</p>
          </div>
        </section>

        <section class="chart-section">
          <div class="section-header">
            <h2>📊 Check-ins por día</h2>
          </div>
          <div class="chart-container">
            <canvas id="checkInsByDayChart"></canvas>
          </div>
        </section>

        <button class="btn-add-habit" id="openCreateModal">+ Crear Hábito</button>
      </main>

      <footer class="footer">
        <div class="footer-container">
          <p class="footer-text">
            © 2026. FreeNotes.pro - All rights REVERSED
            <span class="footer-span">
              Made with ♥ in Medellín Colombia, by
              <a href="https://gndx.dev" class="footer-link">GNDX</a>
            </span>
          </p>
        </div>
      </footer>
    </div>

    <!-- Create Habit Modal -->
    <div id="createHabitModal" class="modal">
      <div class="modal-content">
        <div class="modal-header">
          <h3>Crear Hábito</h3>
          <button class="close-modal" data-modal="createHabitModal">&times;</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label for="habitName">Nombre del hábito</label>
            <input type="text" id="habitName" placeholder="Ej: Hacer ejercicio" />
          </div>
          <div class="form-group">
            <label for="habitFrequency">Frecuencia</label>
            <select id="habitFrequency">
              <option value="daily">Diario</option>
              <option value="weekly">Semanal</option>
            </select>
          </div>
          <p class="info-text">Máximo 5 hábitos</p>
        </div>
        <div class="modal-footer">
          <button class="btn-secondary" data-modal="createHabitModal">Cancelar</button>
          <button class="btn-primary" id="createHabitBtn">Crear</button>
        </div>
      </div>
    </div>

    <!-- Register Habit Modal -->
    <div id="registerModal" class="modal">
      <div class="modal-content">
        <div class="modal-header">
          <h3>Registrar Hábito</h3>
          <button class="close-modal" data-modal="registerModal">&times;</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label for="habitSelect">Selecciona un hábito</label>
            <select id="habitSelect">
              <option value="">Selecciona un hábito</option>
            </select>
          </div>
          <div class="form-group">
            <label for="checkInDate">Fecha</label>
            <input type="date" id="checkInDate" />
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn-secondary" data-modal="registerModal">Cancelar</button>
          <button class="btn-primary" id="checkInBtn">Registrar</button>
        </div>
      </div>
    </div>

    <!-- Filter Modal -->
    <div id="filterModal" class="modal">
      <div class="modal-content">
        <div class="modal-header">
          <h3>Filtrar</h3>
          <button class="close-modal" data-modal="filterModal">&times;</button>
        </div>
        <div class="modal-body">
          <form id="filterForm">
            <div class="form-group">
              <label for="frequency">Frecuencia</label>
              <select id="frequency" name="frequency">
                <option value="all">Todas</option>
                <option value="daily">Diario</option>
                <option value="weekly">Semanal</option>
                <option value="monthly">Mensual</option>
              </select>
            </div>
            <div class="form-group">
              <label for="streakStatus">Estado de racha</label>
              <select id="streakStatus" name="streakStatus">
                <option value="all">Todos</option>
                <option value="active">Con racha activa</option>
                <option value="inactive">Sin racha</option>
              </select>
            </div>
            <div class="form-group">
              <label for="minStreak">Racha mínima</label>
              <input type="number" id="minStreak" name="minStreak" min="0" value="0" />
            </div>
            <div class="form-group">
              <label for="search">Buscar</label>
              <input type="text" id="search" name="search" placeholder="Buscar por nombre..." />
            </div>
            <div class="modal-footer">
              <button class="btn-secondary" type="button" data-modal="filterModal">Cancelar</button>
              <button class="btn-primary" type="submit" id="filterBtn">Filtrar</button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <div id="messageBox" class="message-box hidden"></div>
  `;
}
