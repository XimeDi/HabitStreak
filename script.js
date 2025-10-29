document.addEventListener('DOMContentLoaded', () => {
    const registerButton = document.getElementById('register-button');
    const signupForm = document.getElementById('signup-form');
    const signupModal = document.getElementById('signupModal');
    
    // Función para manejar la simulación de registro
    const handleRegistration = (event) => {
        event.preventDefault(); // Detiene el envío real del formulario

        // 1. Ocultar el modal de Bootstrap
        const modalInstance = bootstrap.Modal.getInstance(signupModal);
        if (modalInstance) {
            modalInstance.hide();
        }
        
        // 2. Mostrar el mensaje de éxito (pop up simple)
        alert('🎉 ¡Registro Exitoso! Bienvenido/a a HabitStreak. Tu racha empieza ahora.');
        
        // Limpiar el formulario después del "registro"
        signupForm.reset();
    };

    // Asignar el evento al botón de registro dentro del modal
    if (registerButton) {
        registerButton.addEventListener('click', handleRegistration);
    }
    // Asignar el evento al envío del formulario
    if (signupForm) {
        signupForm.addEventListener('submit', handleRegistration);
    }
});



// FUNCIÓN PARA CICLAR Y REGISTRAR HÁBITOS POR DÍA

// Objeto para mapear nombres cortos a clases CSS
const HABIT_MAP = {
    'water': { name: 'Beber Agua', class: 'bg-habit-water' },
    'meditate': { name: 'Meditar', class: 'bg-habit-meditate' },
    'gym': { name: 'Gimnasio', class: 'bg-habit-gym' },
    'read': { name: 'Leer', class: 'bg-habit-read' }
};

document.querySelectorAll('.calendar-table .day-toggleable').forEach(cell => {
    const habitString = cell.getAttribute('data-habits');
    
    // Si no hay hábitos definidos o la lista está vacía, saltar el evento.
    if (!habitString) return; 

    // Convertir la cadena de data-habits a un array
    const habitKeys = habitString.split(',').map(h => h.trim());

    // Inicializar el índice actual de la racha a -1 (sin hábito registrado)
    let currentHabitIndex = -1;

    cell.addEventListener('click', function(e) {
        e.stopPropagation();

        // Limpiar las etiquetas de hábitos anteriores
        this.querySelectorAll('.event').forEach(tag => tag.remove());
        
        // mover al siguiente hábito en el ciclo
        currentHabitIndex = (currentHabitIndex + 1) % (habitKeys.length + 1);
        
        // Si currentHabitIndex es -1 (el "reset" implícito después del último), no hacer nada
        if (currentHabitIndex === habitKeys.length) {
            currentHabitIndex = -1; // Resetear después de pasar el último
            cell.classList.remove('day-completed');
            return; 
        }

        // Registrar el nuevo hábito (si no se reseteó)
        if (currentHabitIndex >= 0) {
            cell.classList.add('day-completed');
            const currentKey = habitKeys[currentHabitIndex];
            const habitData = HABIT_MAP[currentKey];
            
            if (habitData) {
                const newTag = document.createElement('span');
                newTag.className = `event ${habitData.class}`;
                newTag.textContent = habitData.name;
                
                this.appendChild(newTag);
            }
        }
    });
});


// MODELO DE DATOS Y LÓGICA DE ESTADÍSTICAS DINÁMICAS
    
// Objeto para rastrear el estado de cumplimiento del día (Día del mes: [Hábito Cumplido])
// Inicializar con algunos datos para demostrar la racha
const dailyCompliance = {
    '10': ['water'], 
    '11': ['water', 'read'], 
    '12': ['water', 'read', 'gym'],
    '13': ['water', 'read', 'gym'],
    '14': ['water', 'read', 'gym'], 
};

function updateStats() {
    // --- DÍAS DE RACHA (Streak) ---
    let currentStreak = 0;
    // Asume que la racha solo cuenta hacia atrás desde el día actual (14)
    for (let i = 14; i >= 1; i--) {
        const dayKey = i.toString();
        // Verificar si el día existe Y si tiene al menos un hábito cumplido
        if (dailyCompliance[dayKey] && dailyCompliance[dayKey].length > 0) {
            currentStreak++;
        } else if (i < 14) {
            // Si encuentra un día roto antes del día actual, rompe la racha
            break;
        }
    }
    document.querySelector('.row.text-center .col-4:nth-child(1) .d-block').textContent = currentStreak;


    // HÁBITOS ACTIVOS 
    const allHabits = new Set();
    // Recorre todos los días con el atributo data-habits y suma los hábitos ÚNICOS
    document.querySelectorAll('.calendar-table .day-toggleable').forEach(cell => {
            const habitString = cell.getAttribute('data-habits');
            if (habitString) {
            habitString.split(',').forEach(h => allHabits.add(h.trim()));
            }
    });
    document.querySelector('.row.text-center .col-4:nth-child(3) .d-block').textContent = allHabits.size;
    
    
    // PORCENTAJE DE CUMPLIMIENTO (Cumplimiento Global)
    // Contar cuántos días del mes tienen al menos un hábito cumplido vs. total de días disponibles
    const totalDaysChecked = 14; 
    let completedDays = Object.keys(dailyCompliance).length;
    
    const compliancePercentage = totalDaysChecked > 0 
        ? Math.round((completedDays / totalDaysChecked) * 100) 
        : 0;

    document.querySelector('.row.text-center .col-4:nth-child(2) .d-block').textContent = compliancePercentage + '%';
}
