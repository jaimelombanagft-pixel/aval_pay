# 📊 DIAGRAMAS DE FLUJO: PAYMENT INTELLIGENCE ASSISTANT
## Visualización de Arquitectura y Flujos

---

## 🔄 DIAGRAMA 1: FLUJO GENERAL DEL SISTEMA

```mermaid
graph TD
    A[Usuario Ingresa a AvalPayCenter] --> B{¿Primera Vez?}
    B -->|Sí| C[Modo Observación]
    B -->|No| D{¿Tiene 3+ Transacciones?}
    
    C --> E[Usuario Completa 1er Pago]
    E --> F[Activar Payment Intelligence]
    
    D -->|Sí| G[IA Completamente Activa]
    D -->|No| F
    
    F --> H[Recopilar Datos de Sesión]
    
    G --> I[Usuario Inicia Nuevo Pago]
    I --> J[Análisis en Tiempo Real]
    
    J --> K{¿Detecta Duplicado?}
    K -->|Sí| L[Mostrar Alerta de Duplicado]
    K -->|No| M{¿Servicio Variable?}
    
    M -->|Sí| N[Activar Predictor ML]
    M -->|No| O[Continuar Normal]
    
    N --> P[Mostrar Predicción de Monto]
    
    L --> Q{Decisión Usuario}
    Q -->|Cancelar| R[Volver al Dashboard]
    Q -->|Continuar| S[Procesar Pago]
    
    P --> T[Usuario Ingresa Referencia]
    O --> T
    
    T --> U[Validar Monto]
    U --> V{¿Anomalía?}
    
    V -->|Sí| W[Alerta de Anomalía]
    V -->|No| X[Confirmar Pago]
    
    W --> Y{Decisión Usuario}
    Y -->|Verificar| Z[Contactar Banco]
    Y -->|Continuar| X
    
    X --> AA[Procesar Transacción]
    AA --> AB{¿Exitoso?}
    
    AB -->|Sí| AC[Registrar Transacción]
    AB -->|No| AD[Manejar Error]
    
    AC --> AE[Actualizar Score]
    AE --> AF[Verificar Logros]
    AF --> AG[Mostrar Confirmación]
    
    AD --> AH{¿Fondos Insuficientes?}
    AH -->|Sí| AI[Ofrecer Soluciones]
    AH -->|No| AJ[Reintento Automático]
    
    AI --> AK{Decisión Usuario}
    AK -->|Pago Parcial| X
    AK -->|Transferir| AL[Guía de Transferencia]
    AK -->|Programar| AM[Programar para Después]
    
    AJ --> AB
    
    AG --> AN[Usuario Sale]
    R --> AN
    Z --> AN
    AM --> AN
    
    AN --> AO[Guardar Estado]
    AO --> AP[Fin]

    style G fill:#90EE90
    style L fill:#FFB6C1
    style W fill:#FFD700
    style AC fill:#87CEEB
    style AD fill:#FF6347
```

---

## 🧠 DIAGRAMA 2: ARQUITECTURA DE SERVICIOS

```mermaid
graph TB
    subgraph "Frontend Layer"
        A[HomeComponent]
        B[PaymentComponent]
        C[PIWidgetComponent]
        D[PIAlertModalComponent]
        E[PIScoreCardComponent]
    end
    
    subgraph "Services Layer"
        F[PIEngineService]
        G[PIMLPredictorService]
        H[PIAnomalyDetectorService]
        I[PIStorageService]
        J[PIGamificationService]
        K[PIAnalyticsService]
        L[PINotificationService]
    end
    
    subgraph "Processing Layer"
        M[Web Worker ML]
        N[Service Worker]
    end
    
    subgraph "Storage Layer"
        O[LocalStorage]
        P[IndexedDB]
        Q[Crypto API]
    end
    
    subgraph "External APIs"
        R[TensorFlow.js]
        S[Notification API]
        T[Payment Gateway]
    end
    
    A --> C
    A --> E
    B --> D
    B --> F
    C --> F
    
    F --> G
    F --> H
    F --> I
    F --> J
    F --> K
    F --> L
    
    G --> M
    G --> R
    
    L --> N
    L --> S
    
    I --> O
    I --> P
    I --> Q
    
    B --> T

    style F fill:#4169E1,color:#FFF
    style M fill:#32CD32,color:#FFF
    style I fill:#FFD700
    style T fill:#FF6347,color:#FFF
```

---

## 🔍 DIAGRAMA 3: DETECCIÓN DE DUPLICADOS

```mermaid
sequenceDiagram
    participant U as Usuario
    participant UI as PaymentForm
    participant PE as PIEngine
    participant PS as PIStorage
    participant M as Modal
    
    U->>UI: Selecciona Servicio
    U->>UI: Ingresa Referencia
    
    UI->>PE: checkDuplicate(transaction)
    activate PE
    
    PE->>PS: getRecentTransactions(24h)
    activate PS
    PS-->>PE: transactions[]
    deactivate PS
    
    PE->>PE: Comparar servicio + referencia
    
    alt Duplicado Encontrado
        PE-->>UI: isDuplicate: true
        deactivate PE
        UI->>M: Mostrar Alerta
        M->>U: "¿Seguro que quieres pagar nuevamente?"
        
        alt Usuario Cancela
            U->>M: [Cancelar]
            M->>UI: Close
            UI->>U: Volver al Dashboard
        else Usuario Confirma
            U->>M: [Pagar Igual]
            M->>UI: Continuar
            UI->>PE: recordEvent('duplicate_confirmed')
        end
    else No Duplicado
        PE-->>UI: isDuplicate: false
        deactivate PE
        UI->>U: Continuar Normal
    end
```

---

## 🔮 DIAGRAMA 4: PREDICCIÓN DE MONTO (ML)

```mermaid
flowchart TD
    A[Usuario Selecciona Servicio Variable] --> B[PIEngineService]
    B --> C[PIMLPredictorService]
    
    C --> D{¿Web Workers Disponible?}
    
    D -->|Sí| E[Iniciar Web Worker]
    D -->|No| F[Procesamiento en Main Thread]
    
    E --> G[ml-processor.worker.ts]
    G --> H[Recuperar Historial]
    
    F --> H
    
    H --> I{¿Tiene 3+ Pagos?}
    
    I -->|No| J[No hay suficiente historial]
    J --> K[Continuar sin predicción]
    
    I -->|Sí| L[Calcular Estadísticas]
    L --> M[Promedio]
    L --> N[Mín/Máx]
    L --> O[Tendencia]
    
    M --> P[TensorFlow.js]
    N --> P
    O --> P
    
    P --> Q[Aplicar Modelo de Regresión]
    Q --> R[Generar Predicción]
    
    R --> S{¿Confianza > 80%?}
    
    S -->|Sí| T[Mostrar Predicción al Usuario]
    S -->|No| U[Mostrar Rango Amplio]
    
    T --> V[Usuario Ingresa Referencia]
    U --> V
    K --> V
    
    V --> W[Comparar Monto Real vs. Predicción]
    
    W --> X{¿Diferencia > 40%?}
    
    X -->|Sí| Y[Activar Detector de Anomalías]
    X -->|No| Z[Continuar Normal]
    
    Y --> AA[Mostrar Alerta de Anomalía]
    
    style P fill:#32CD32,color:#FFF
    style Y fill:#FF6347,color:#FFF
    style T fill:#4169E1,color:#FFF
```

---

## 🎯 DIAGRAMA 5: CÁLCULO DE SCORE

```mermaid
graph LR
    A[Todas las Transacciones] --> B[PIEngineService]
    
    B --> C[Componente 1: Pagos a Tiempo]
    B --> D[Componente 2: Sin Duplicados]
    B --> E[Componente 3: Optimización]
    B --> F[Componente 4: Uso Descuentos]
    
    C --> G{¿Pagó antes de vencimiento?}
    G -->|Sí| H[+40 pts ponderados]
    G -->|No| I[0 pts]
    
    D --> J{¿Evitó duplicados?}
    J -->|Sí| K[+20 pts ponderados]
    J -->|No| L[0 pts]
    
    E --> M{¿Siguió recomendaciones?}
    M -->|Sí| N[+25 pts ponderados]
    M -->|No| O[0 pts]
    
    F --> P{¿Usó descuentos?}
    P -->|Sí| Q[+15 pts ponderados]
    P -->|No| R[0 pts]
    
    H --> S[Sumar Componentes]
    K --> S
    N --> S
    Q --> S
    
    I --> S
    L --> S
    O --> S
    R --> S
    
    S --> T[Score Total /100]
    
    T --> U{Score Range}
    
    U -->|0-40| V[Crítico 🔴]
    U -->|41-60| W[Necesita Atención 🟠]
    U -->|61-75| X[Regular 🟡]
    U -->|76-90| Y[Bueno 🟢]
    U -->|91-100| Z[Excelente 💚]
    
    V --> AA[Mostrar al Usuario]
    W --> AA
    X --> AA
    Y --> AA
    Z --> AA
    
    style T fill:#4169E1,color:#FFF
    style Z fill:#32CD32,color:#FFF
    style V fill:#FF6347,color:#FFF
```

---

## 🏆 DIAGRAMA 6: SISTEMA DE GAMIFICACIÓN

```mermaid
stateDiagram-v2
    [*] --> Beginner: Primera transacción
    
    Beginner --> Intermediate: 10 pagos completados
    Intermediate --> Advanced: 50 pagos + Score 80+
    Advanced --> Expert: 100 pagos + Score 90+
    Expert --> Master: 250 pagos + Score 95+
    
    state Beginner {
        [*] --> FirstPayment
        FirstPayment --> OnTime3: "Puntual Principiante"
        OnTime3 --> [*]
    }
    
    state Intermediate {
        [*] --> OnTime10
        OnTime10 --> FirstGrouping: "Pagador Puntual"
        FirstGrouping --> SmartPayer: "Pagador Estratégico"
        SmartPayer --> [*]
    }
    
    state Advanced {
        [*] --> NoDuplicates
        NoDuplicates --> Savings100K: "Detector de Errores"
        Savings100K --> OptimizationMaster: "Ahorrador Inteligente"
        OptimizationMaster --> [*]
    }
    
    state Expert {
        [*] --> PerfectMonth
        PerfectMonth --> Influencer: "Mes Perfecto"
        Influencer --> Ambassador: "Influencer Financiero"
        Ambassador --> [*]
    }
    
    state Master {
        [*] --> Legend
        Legend --> HallOfFame: "Leyenda de Pagos"
        HallOfFame --> [*]: "Salón de la Fama"
    }
    
    note right of Beginner
        Score: 0-50
        Logros: 3
        Beneficios: Básicos
    end note
    
    note right of Intermediate
        Score: 51-75
        Logros: 8
        Beneficios: Descuentos
    end note
    
    note right of Advanced
        Score: 76-85
        Logros: 15
        Beneficios: Asesoría
    end note
    
    note right of Expert
        Score: 86-95
        Logros: 25
        Beneficios: Premium
    end note
    
    note right of Master
        Score: 96-100
        Logros: 40
        Beneficios: VIP
    end note
```

---

## 🔄 DIAGRAMA 7: MANEJO DE ESTADOS (ERROR/REINTENTO)

```mermaid
stateDiagram-v2
    [*] --> Iniciando: Usuario inicia pago
    
    Iniciando --> Validando: Datos ingresados
    
    Validando --> Procesando: Validación OK
    Validando --> ErrorDatos: Datos incorrectos
    
    Procesando --> Exitoso: Pago aprobado
    Procesando --> ErrorFondos: Fondos insuficientes
    Procesando --> ErrorTecnico: Error de sistema
    
    ErrorDatos --> Corrigiendo: Usuario corrige
    Corrigiendo --> Validando
    
    ErrorFondos --> AnalizandoSoluciones
    AnalizandoSoluciones --> PagoParcial: Opción 1
    AnalizandoSoluciones --> Transferir: Opción 2
    AnalizandoSoluciones --> Programar: Opción 3
    
    PagoParcial --> Procesando
    Transferir --> Esperando: Guía mostrada
    Programar --> Guardado: Para después
    
    ErrorTecnico --> ReintentoAutomatico
    ReintentoAutomatico --> Procesando: Intento 2
    ReintentoAutomatico --> Procesando: Intento 3
    ReintentoAutomatico --> ErrorPermanente: Agotados intentos
    
    ErrorPermanente --> ContactarSoporte
    ContactarSoporte --> [*]
    
    Esperando --> [*]: Usuario sale
    Guardado --> [*]: Estado guardado
    
    Exitoso --> ActualizarScore
    ActualizarScore --> VerificarLogros
    VerificarLogros --> MostrarConfirmacion
    MostrarConfirmacion --> [*]
    
    state Exitoso {
        [*] --> RegistrarTransaccion
        RegistrarTransaccion --> EmitirComprobante
        EmitirComprobante --> [*]
    }
    
    state AnalizandoSoluciones {
        [*] --> DetectarSaldo
        DetectarSaldo --> DetectarOtrasCuentas
        DetectarOtrasCuentas --> CalcularOpciones
        CalcularOpciones --> [*]
    }
    
    note right of Exitoso
        ✅ Score +3 a +10 pts
        🏆 Verificar logros
        📊 Analytics
    end note
    
    note right of ErrorFondos
        💡 Soluciones inteligentes
        📊 Probabilidad éxito
        🎯 Recomendaciones
    end note
    
    note right of ErrorTecnico
        🔄 Max 3 reintentos
        ⏱️ Backoff exponencial
        📈 Prob. éxito: 95%
    end note
```

---

## 🌊 DIAGRAMA 8: FLUJO DE ABANDONO Y RE-ENGAGEMENT

```mermaid
sequenceDiagram
    participant U as Usuario
    participant UI as PaymentForm
    participant PE as PIEngine
    participant PS as PIStorage
    participant SW as Service Worker
    participant N as Notification API
    
    U->>UI: Inicia Pago
    UI->>PE: startPaymentSession()
    
    PE->>PS: saveSessionState()
    Note over PS: Guarda en LocalStorage
    
    U->>UI: Sale de la página
    UI->>PE: detectAbandonment()
    
    PE->>PS: savePendingPayment(data)
    Note over PS: Marca como abandonado
    
    alt Usuario tiene notificaciones habilitadas
        PE->>SW: scheduleNotification(1h)
        SW->>N: Enviar notificación (1 hora después)
        N-->>U: 🔔 "Pago pendiente: $850,000"
        
        alt Usuario ignora
            SW->>N: Enviar notificación (12h después)
            N-->>U: 🚨 "Vence en 12 horas"
        end
    end
    
    U->>UI: Regresa a la página
    UI->>PE: checkPendingPayment()
    
    PE->>PS: getPendingPayment()
    PS-->>PE: pendingPaymentData
    
    alt Pago pendiente encontrado
        PE->>UI: showReengagementBanner()
        UI-->>U: "👋 Tienes un pago pendiente"
        
        U->>UI: [Completar Ahora]
        UI->>PE: resumePayment()
        
        PE->>PS: restoreSessionState()
        PS-->>UI: Datos precargados
        
        UI-->>U: Formulario listo para completar
        
        Note over U,UI: Usuario completa pago
        
        UI->>PE: recordReengagement()
        PE->>PS: clearPendingPayment()
        
        PE->>PS: updateMetrics({<br/>reengagement: true,<br/>timeElapsed: '2h'<br/>})
    else No hay pago pendiente
        UI-->>U: Dashboard normal
    end
```

---

## 📊 DIAGRAMA 9: ARQUITECTURA DE DATOS

```mermaid
erDiagram
    USER ||--o{ TRANSACTION : makes
    USER ||--o{ ACHIEVEMENT : unlocks
    USER ||--|| USER_DATA : has
    
    TRANSACTION ||--o{ PAYMENT_HISTORY : records
    TRANSACTION ||--o{ ANALYTICS_EVENT : generates
    
    USER {
        string id PK
        string name
        string email
        date joinDate
        int currentScore
        string level
    }
    
    USER_DATA {
        string userId FK
        int score
        int totalTransactions
        float totalSavings
        json achievementsUnlocked
        string level
        date lastActivity
    }
    
    TRANSACTION {
        string id PK
        string userId FK
        string service
        string reference
        float amount
        string status
        date timestamp
        date dueDate
        bool paidBeforeDueDate
        bool wasOptimized
        float discountApplied
        bool isDuplicate
        int retries
    }
    
    PAYMENT_HISTORY {
        string id PK
        string transactionId FK
        string service
        float amount
        date paidDate
        json metadata
    }
    
    ACHIEVEMENT {
        string id PK
        string name
        string description
        string icon
        int points
        json criteria
    }
    
    ANALYTICS_EVENT {
        string id PK
        string transactionId FK
        string eventType
        json eventData
        date timestamp
    }
```

---

## 🔐 DIAGRAMA 10: FLUJO DE PRIVACIDAD (ZERO-KNOWLEDGE)

```mermaid
flowchart TB
    subgraph Browser["Navegador del Usuario (Cliente)"]
        A[Datos Sensibles]
        B[Crypto API]
        C[Web Worker Isolado]
        D[LocalStorage Encriptado]
        E[IndexedDB Encriptado]
        F[TensorFlow.js Local]
    end
    
    subgraph Server["Servidor AvalPayCenter"]
        G[API Gateway]
        H[Analytics Anonimizados]
        I[Payment Gateway]
    end
    
    A --> B
    B -->|Encriptar| D
    B -->|Encriptar| E
    
    A --> C
    C -->|ML Processing| F
    F -->|Predicción| C
    C -->|Resultado| A
    
    D -->|Leer Encriptado| B
    E -->|Leer Encriptado| B
    B -->|Desencriptar| A
    
    A -.->|Solo metadatos<br/>anonimizados| G
    G --> H
    
    A -->|Comando de pago| I
    I -.->|Resultado| A
    
    style A fill:#90EE90
    style B fill:#4169E1,color:#FFF
    style C fill:#32CD32,color:#FFF
    style D fill:#FFD700
    style E fill:#FFD700
    style F fill:#FF69B4,color:#FFF
    
    note1[Nunca se envían al servidor:<br/>• Montos específicos<br/>• Referencias de pago<br/>• Historial completo<br/>• Score personal]
    
    note2[Solo se envían:<br/>• Eventos anonimizados<br/>• Métricas agregadas<br/>• A/B test variants]
```

---

## ✨ CONCLUSIÓN DE DIAGRAMAS

Estos diagramas ilustran:

✅ **Flujos completos** de principio a fin  
✅ **Arquitectura de servicios** modular y escalable  
✅ **Procesamiento inteligente** con ML en el cliente  
✅ **Privacidad garantizada** con Zero-Knowledge  
✅ **Manejo robusto de errores** y reintentos  
✅ **Sistema de gamificación** progresivo y motivador  

**Resultado:** Documentación técnica visual completa para implementación. 🚀
