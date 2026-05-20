// App.js — Fundamentos de Programación: App Móvil
// React Native + React Navigation

import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  StatusBar, SafeAreaView, Dimensions
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const { width } = Dimensions.get('window');

// ─── DESIGN TOKENS ──────────────────────────────────────────────────────────
const T = {
  bg:       '#0a0a0f',
  surface:  '#12121a',
  surface2: '#1a1a26',
  border:   'rgba(255,255,255,0.08)',
  border2:  'rgba(255,255,255,0.16)',
  text:     '#f0ede8',
  muted:    '#888899',
  accent:   '#7c6af7',
  teal:     '#4ecdc4',
  amber:    '#f7c948',
  coral:    '#f06a50',
  fontMono: 'monospace',
};

// ─── SHARED COMPONENTS ──────────────────────────────────────────────────────
const Tag = ({ label, color }) => (
  <View style={[s.tag, { backgroundColor: color + '22', borderColor: color + '44' }]}>
    <Text style={[s.tagText, { color }]}>{label}</Text>
  </View>
);

const Card = ({ children, style }) => (
  <View style={[s.card, style]}>{children}</View>
);

const CardTitle = ({ children, tag, tagColor }) => (
  <View style={s.cardHeader}>
    <Text style={s.cardTitle}>{children}</Text>
    {tag && <Tag label={tag} color={tagColor || T.accent} />}
  </View>
);

const Body = ({ children }) => (
  <Text style={s.body}>{children}</Text>
);

const Strong = ({ children }) => (
  <Text style={s.strong}>{children}</Text>
);

const CodeBlock = ({ code }) => (
  <View style={s.codeBlock}>
    <Text style={s.codeText}>{code}</Text>
  </View>
);

const MiniCard = ({ title, children, accentColor }) => (
  <View style={[s.miniCard, accentColor && { borderTopWidth: 2, borderTopColor: accentColor }]}>
    <Text style={s.miniTitle}>{title}</Text>
    <Text style={s.miniBody}>{children}</Text>
  </View>
);

const FlowRow = ({ steps }) => (
  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 12 }}>
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      {steps.map((step, i) => (
        <React.Fragment key={i}>
          <View style={s.flowStep}><Text style={s.flowStepText}>{step}</Text></View>
          {i < steps.length - 1 && <Text style={s.arrow}>→</Text>}
        </React.Fragment>
      ))}
    </View>
  </ScrollView>
);

const SectionWrap = ({ children }) => (
  <SafeAreaView style={{ flex: 1, backgroundColor: T.bg }}>
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={s.screen}
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  </SafeAreaView>
);

// ─── SCREENS ────────────────────────────────────────────────────────────────

// HOME
function HomeScreen({ navigation }) {
  const items = [
    { icon: '🗃️', label: 'Repositorio',    sub: '1 concepto',   screen: 'Repositorio',    color: T.teal },
    { icon: '💻', label: 'Programación',   sub: '5 conceptos',  screen: 'Programacion',   color: T.accent },
    { icon: '🧠', label: 'Pensamiento',    sub: '4 pilares',    screen: 'Pensamiento',    color: T.amber },
    { icon: '🚀', label: 'Desarrollo',     sub: '3 temas',      screen: 'Desarrollo',     color: T.coral },
  ];
  return (
    <SectionWrap>
      <View style={s.heroBadge}>
        <Text style={s.heroBadgeText}>✦  FUNDAMENTOS DE COMPUTACIÓN</Text>
      </View>
      <Text style={s.heroTitle}>Aprende los{'\n'}<Text style={{ color: T.accent }}>conceptos clave</Text>{'\n'}del desarrollo</Text>
      <Text style={s.heroSub}>Repositorios, programación, pensamiento computacional y arquitectura de apps.</Text>

      <View style={s.homeGrid}>
        {items.map((item) => (
          <TouchableOpacity
            key={item.screen}
            style={[s.homeTile, { borderTopColor: item.color, borderTopWidth: 2 }]}
            onPress={() => navigation.navigate(item.screen)}
            activeOpacity={0.75}
          >
            <Text style={s.tileIcon}>{item.icon}</Text>
            <Text style={s.tileLabel}>{item.label}</Text>
            <Text style={s.tileSub}>{item.sub}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Card style={{ marginTop: 8 }}>
        <Text style={[s.monoLabel, { color: T.muted, marginBottom: 8 }]}>MENÚ LATERAL</Text>
        <Body>Usa el menú lateral (☰) para navegar rápidamente entre cada concepto sin volver al inicio.</Body>
      </Card>
    </SectionWrap>
  );
}

// REPOSITORIO
function RepositorioScreen() {
  return (
    <SectionWrap>
      <Text style={s.pageTitle}>Repositorio de Software</Text>
      <Tag label="Control de versiones" color={T.teal} />

      <Card style={{ marginTop: 20 }}>
        <CardTitle tag="Definición" tagColor={T.teal}>¿Qué es un Repositorio?</CardTitle>
        <Body>
          Un <Strong>repositorio de software</Strong> es un almacén centralizado donde se guarda el código fuente de un proyecto junto con su historial completo de cambios.{'\n\n'}
          Permite que múltiples desarrolladores trabajen en el mismo proyecto de forma organizada. El sistema más usado es <Strong>Git</Strong>, que registra cada modificación: quién la hizo, cuándo y por qué.
        </Body>
      </Card>

      <Card>
        <CardTitle tag="Flujo" tagColor={T.teal}>Ciclo básico con Git</CardTitle>
        <FlowRow steps={['Código local', 'git add', 'git commit', 'git push', 'Remoto']} />
      </Card>

      <Card>
        <CardTitle tag="Tipos" tagColor={T.teal}>Local vs Remoto</CardTitle>
        <View style={s.twoCol}>
          <MiniCard title="📦 Local" accentColor={T.accent}>
            Vive en tu máquina. Sin internet. Tu espacio de trabajo personal con toda la historia.
          </MiniCard>
          <MiniCard title="☁️ Remoto" accentColor={T.teal}>
            Alojado en GitHub, GitLab, etc. Punto central de sincronización del equipo.
          </MiniCard>
          <MiniCard title="🌿 Ramas" accentColor={T.amber}>
            Líneas paralelas de desarrollo. Trabajas en features sin afectar el código principal.
          </MiniCard>
          <MiniCard title="🔀 Pull Request" accentColor={T.coral}>
            Proceso para integrar cambios con revisión de código antes de fusionar.
          </MiniCard>
        </View>
      </Card>

      <Card>
        <CardTitle tag="Código" tagColor={T.teal}>Comandos Git esenciales</CardTitle>
        <CodeBlock code={`# Inicializar repositorio
git init

# Ver estado de archivos
git status

# Preparar cambios
git add .

# Guardar punto de control
git commit -m "feat: nuevo login"

# Subir al remoto
git push origin main

# Crear nueva rama
git checkout -b feature/nueva-funcion`} />
      </Card>
    </SectionWrap>
  );
}

// PROGRAMACIÓN
function ProgramacionScreen() {
  return (
    <SectionWrap>
      <Text style={s.pageTitle}>Programación Básica</Text>
      <Tag label="5 conceptos" color={T.accent} />

      <Card style={{ marginTop: 20 }}>
        <CardTitle tag="Definición" tagColor={T.accent}>¿Qué es Programar?</CardTitle>
        <Body>
          <Strong>Programar</Strong> es escribir instrucciones precisas que una computadora entiende y ejecuta para resolver un problema.{'\n\n'}
          Un <Strong>lenguaje de programación</Strong> (Python, JavaScript, Java) es el idioma para comunicarse con la máquina. Todos comparten los mismos conceptos fundamentales aunque con diferente sintaxis.
        </Body>
      </Card>

      <Card>
        <CardTitle tag="Almacenamiento" tagColor={T.accent}>Variables</CardTitle>
        <Body>Una <Strong>variable</Strong> es un contenedor con nombre que guarda un valor en memoria. Puede cambiar durante la ejecución del programa.</Body>
        <CodeBlock code={`# Python — Tipos de variables
nombre = "María"    # str  → texto
edad   = 20         # int  → entero
nota   = 4.5        # float → decimal
activo = True       # bool → verdad/falso

print(f"Hola {nombre}, tienes {edad} años")`} />
      </Card>

      <Card>
        <CardTitle tag="Control" tagColor={T.accent}>Sentencias de Control de Flujo</CardTitle>
        <Body>Permiten que el programa <Strong>tome decisiones</Strong> y <Strong>repita acciones</Strong> según condiciones.</Body>
        <Text style={[s.monoLabel, { color: T.accent, marginTop: 12 }]}>IF / ELSE — Decisiones</Text>
        <CodeBlock code={`if nota >= 3.0:
    print("Aprobado ✓")
elif nota >= 2.5:
    print("Habilitado")
else:
    print("Reprobado ✗")`} />
        <Text style={[s.monoLabel, { color: T.teal, marginTop: 8 }]}>FOR / WHILE — Bucles</Text>
        <CodeBlock code={`# Repite 5 veces
for i in range(5):
    print(f"Paso {i}")

# Mientras condición sea verdad
contador = 0
while contador < 10:
    contador += 1`} />
      </Card>

      <Card>
        <CardTitle tag="Reutilización" tagColor={T.accent}>Funciones</CardTitle>
        <Body>Una <Strong>función</Strong> es un bloque de código con nombre que realiza una tarea específica y puede ser llamado cuantas veces sea necesario.</Body>
        <CodeBlock code={`def calcular_promedio(notas):
    """Calcula el promedio de notas."""
    if not notas:
        return 0
    return sum(notas) / len(notas)

# Llamar la función
mis_notas = [4.5, 3.8, 4.2, 3.0]
resultado = calcular_promedio(mis_notas)
print(f"Promedio: {resultado}")  # 3.875`} />
      </Card>

      <Card>
        <CardTitle tag="Organización" tagColor={T.accent}>Estructuras de Datos</CardTitle>
        <Body>Formas de <Strong>organizar múltiples datos</Strong> para usarlos eficientemente. Cada estructura tiene sus ventajas.</Body>
        <View style={{ marginTop: 12, gap: 8 }}>
          <MiniCard title="📋 Lista (Array)" accentColor={T.accent}>
            {`frutas = ["mango", "pera", "piña"]\n# Ordenada, acceso por índice, permite duplicados.`}
          </MiniCard>
          <MiniCard title="📖 Diccionario (Map)" accentColor={T.teal}>
            {`persona = {"nombre": "Ana", "edad": 22}\n# Pares clave-valor. Muy usado en APIs.`}
          </MiniCard>
          <MiniCard title="📦 Conjunto (Set)" accentColor={T.amber}>
            {`colores = {"rojo", "azul", "verde"}\n# Sin duplicados. Operaciones de conjuntos.`}
          </MiniCard>
        </View>
      </Card>
    </SectionWrap>
  );
}

// PENSAMIENTO COMPUTACIONAL
function PensamientoScreen() {
  return (
    <SectionWrap>
      <Text style={s.pageTitle}>Pensamiento Computacional</Text>
      <Tag label="4 pilares" color={T.amber} />

      <Card style={{ marginTop: 20 }}>
        <CardTitle tag="Pilar I" tagColor={T.amber}>Descomposición de Problemas</CardTitle>
        <Body>
          Consiste en <Strong>dividir un problema grande en partes más pequeñas y manejables</Strong>. Cada parte es más fácil de entender, diseñar y resolver de forma independiente.
        </Body>
        <Text style={[s.monoLabel, { color: T.amber, marginTop: 12 }]}>Ejemplo: App de notas</Text>
        <FlowRow steps={['App Notas', 'Auth', 'Crear', 'Editar', 'Eliminar', 'DB']} />
      </Card>

      <Card>
        <CardTitle tag="Pilar II" tagColor={T.amber}>Pensamiento Algorítmico</CardTitle>
        <Body>
          Capacidad de <Strong>definir una secuencia ordenada y precisa de pasos</Strong> para resolver un problema. Todo algoritmo tiene: entrada → proceso → salida.
        </Body>
        <MiniCard title="📝 En lenguaje natural:" accentColor={T.amber}>
          {`1. Recibir lista de notas\n2. Sumar todas las notas\n3. Contar cuántas hay\n4. Dividir suma entre conteo\n5. Si ≥ 3.0 → Aprobado\n6. Si no → Reprobado`}
        </MiniCard>
        <CodeBlock code={`def evaluar_estudiante(notas):
    suma = sum(notas)
    n    = len(notas)
    prom = suma / n
    if prom >= 3.0:
        return "Aprobado ✓"
    return "Reprobado ✗"`} />
      </Card>

      <Card>
        <CardTitle tag="Pilar III" tagColor={T.amber}>Reconocimiento de Patrones</CardTitle>
        <Body>
          Habilidad de <Strong>identificar similitudes o regularidades</Strong> entre problemas o datos. Al reconocer un patrón, reutilizamos soluciones conocidas en lugar de empezar desde cero.
        </Body>
        <View style={{ marginTop: 12, gap: 8 }}>
          <MiniCard title="🔄 Patrones repetitivos" accentColor={T.amber}>
            Si algo aparece 3+ veces en el código, probablemente debería ser una función o un bucle.
          </MiniCard>
          <MiniCard title="🏗️ Patrones de diseño" accentColor={T.accent}>
            Soluciones estandarizadas: Singleton, Factory, Observer, MVC...
          </MiniCard>
          <MiniCard title="📊 Patrones en datos" accentColor={T.teal}>
            Usuarios activos con comportamiento similar → personalización de la experiencia.
          </MiniCard>
        </View>
      </Card>

      <Card>
        <CardTitle tag="Pilar IV" tagColor={T.amber}>Abstracción</CardTitle>
        <Body>
          <Strong>Enfocarse en lo esencial</Strong> y ocultar los detalles innecesarios. Trabajamos con conceptos simples sin preocuparnos por la complejidad interna.
        </Body>
        <CodeBlock code={`# Sin abstracción — repetitivo
area1 = 5 * 3
area2 = 8 * 4

# Con abstracción — oculta detalles
class Rectangulo:
    def __init__(self, largo, ancho):
        self.largo = largo
        self.ancho = ancho
    def area(self):
        return self.largo * self.ancho

r = Rectangulo(5, 3)
print(r.area())  # 15 — sin saber cómo`} />
      </Card>
    </SectionWrap>
  );
}

// DESARROLLO DE APLICACIONES
function DesarrolloScreen() {
  return (
    <SectionWrap>
      <Text style={s.pageTitle}>Desarrollo de Aplicaciones</Text>
      <Tag label="Ciclo completo" color={T.coral} />

      <Card style={{ marginTop: 20 }}>
        <CardTitle tag="Infraestructura" tagColor={T.coral}>Entorno de Despliegue</CardTitle>
        <Body>
          El <Strong>entorno de despliegue</Strong> es el conjunto de servidores y configuraciones donde la aplicación vive y es accesible. Existen distintos entornos para separar el trabajo en curso de la producción.
        </Body>
        <View style={{ marginTop: 12, gap: 8 }}>
          <MiniCard title="🔧 Desarrollo (Dev)" accentColor={T.accent}>
            Máquina local del desarrollador. Donde se escribe y prueba el código. Errores aquí son normales.
          </MiniCard>
          <MiniCard title="🧪 Pruebas (Staging)" accentColor={T.amber}>
            Servidor que replica producción. QA valida funcionalidad antes de llegar a usuarios reales.
          </MiniCard>
          <MiniCard title="🚀 Producción (Prod)" accentColor={T.teal}>
            El entorno real con usuarios. Cambios deben estar completamente probados. Alta disponibilidad.
          </MiniCard>
        </View>
        <CodeBlock code={`# Variables por entorno
# .env.development
DB_URL=localhost:5432/app_dev
API_URL=http://localhost:3000

# .env.production
DB_URL=postgres.prod/app
API_URL=https://api.miapp.com`} />
      </Card>

      <Card>
        <CardTitle tag="Planeación" tagColor={T.coral}>Requisitos y Requerimientos</CardTitle>
        <Body>
          Antes de escribir código: entender <Strong>qué debe hacer la app</Strong> y bajo qué condiciones. Son el contrato entre el cliente y el equipo.
        </Body>
        <View style={{ marginTop: 12, gap: 8 }}>
          <MiniCard title="✅ Funcionales" accentColor={T.teal}>
            {`¿Qué hace el sistema?\nEj: El usuario puede iniciar sesión con email y contraseña.`}
          </MiniCard>
          <MiniCard title="⚡ No Funcionales" accentColor={T.amber}>
            {`¿Cómo lo hace?\nEj: La respuesta del login debe ser < 200ms.`}
          </MiniCard>
          <MiniCard title="🚧 Restricciones" accentColor={T.accent}>
            {`Límites del proyecto.\nEj: Funcionar en Android 10+ e iOS 14+.`}
          </MiniCard>
          <MiniCard title="💼 De Negocio" accentColor={T.coral}>
            {`Reglas de la organización.\nEj: Solo premium puede exportar PDF.`}
          </MiniCard>
        </View>
      </Card>

      <Card>
        <CardTitle tag="Estructura" tagColor={T.coral}>Arquitectura de Software</CardTitle>
        <Body>
          La <Strong>arquitectura</Strong> define la estructura de alto nivel: cómo se organizan los componentes y cómo interactúan. Determina la mantenibilidad y escalabilidad.
        </Body>
        <View style={{ marginTop: 12, gap: 8 }}>
          <MiniCard title="🎭 MVC" accentColor={T.accent}>
            Separa Modelo (datos), Vista (UI) y Controlador (lógica). Común en apps web.
          </MiniCard>
          <MiniCard title="⚙️ Microservicios" accentColor={T.teal}>
            La app se divide en servicios independientes que se comunican por APIs.
          </MiniCard>
          <MiniCard title="📱 Cliente-Servidor" accentColor={T.amber}>
            Frontend solicita datos al backend vía API. Estándar para apps móviles.
          </MiniCard>
        </View>
        <Text style={[s.monoLabel, { color: T.coral, marginTop: 16 }]}>Flujo típico de una app móvil:</Text>
        <FlowRow steps={['App RN', 'HTTPS', 'API Node', 'Controller', 'Base Datos']} />
      </Card>
    </SectionWrap>
  );
}

// ─── DRAWER NAVIGATION ──────────────────────────────────────────────────────
const Drawer = createDrawerNavigator();

function CustomDrawerContent(props) {
  return (
    <DrawerContentScrollView
      {...props}
      style={{ backgroundColor: T.surface }}
    >
      <View style={s.drawerHeader}>
        <Text style={s.drawerLogo}>devfundamentos</Text>
        <Text style={s.drawerSub}>Conceptos clave del desarrollo</Text>
      </View>
      <View style={{ paddingHorizontal: 12 }}>
        {[
          { name: 'Home',         label: '🏠  Inicio',                color: T.text },
          { name: 'Repositorio',  label: '🗃️  Repositorio de Software', color: T.teal },
          { name: 'Programacion', label: '💻  Programación Básica',    color: T.accent },
          { name: 'Pensamiento',  label: '🧠  Pensamiento Computacional', color: T.amber },
          { name: 'Desarrollo',   label: '🚀  Desarrollo de Apps',      color: T.coral },
        ].map(item => (
          <TouchableOpacity
            key={item.name}
            style={[
              s.drawerItem,
              props.state.routes[props.state.index].name === item.name && s.drawerItemActive
            ]}
            onPress={() => props.navigation.navigate(item.name)}
          >
            <Text style={[s.drawerItemText, { color: item.color }]}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={s.drawerFooter}>
        <Text style={s.drawerFooterText}>Fundamentos de Programación</Text>
      </View>
    </DrawerContentScrollView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor={T.bg} />
      <Drawer.Navigator
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          headerStyle: { backgroundColor: T.surface, borderBottomWidth: 0.5, borderBottomColor: T.border },
          headerTintColor: T.text,
          headerTitleStyle: { fontFamily: 'monospace', fontSize: 15, fontWeight: '600' },
          drawerStyle: { backgroundColor: T.surface, width: 280 },
          sceneContainerStyle: { backgroundColor: T.bg },
        }}
      >
        <Drawer.Screen name="Home"         component={HomeScreen}         options={{ title: 'devfundamentos' }} />
        <Drawer.Screen name="Repositorio"  component={RepositorioScreen}  options={{ title: 'Repositorio' }} />
        <Drawer.Screen name="Programacion" component={ProgramacionScreen} options={{ title: 'Programación' }} />
        <Drawer.Screen name="Pensamiento"  component={PensamientoScreen}  options={{ title: 'Pensamiento Computacional' }} />
        <Drawer.Screen name="Desarrollo"   component={DesarrolloScreen}   options={{ title: 'Desarrollo de Apps' }} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

// ─── STYLES ─────────────────────────────────────────────────────────────────
const s = StyleSheet.create({
  screen: { padding: 16, paddingBottom: 48, gap: 16 },

  // Hero
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(124,106,247,0.12)',
    borderWidth: 0.5, borderColor: 'rgba(124,106,247,0.3)',
    borderRadius: 100, paddingHorizontal: 14, paddingVertical: 6,
    marginBottom: 20,
  },
  heroBadgeText: { color: T.accent, fontFamily: 'monospace', fontSize: 10, letterSpacing: 1 },
  heroTitle: { fontSize: 34, fontWeight: '800', color: T.text, lineHeight: 38, marginBottom: 12 },
  heroSub: { color: T.muted, fontSize: 15, lineHeight: 22, marginBottom: 28 },

  homeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  homeTile: {
    width: (width - 48) / 2,
    backgroundColor: T.surface,
    borderWidth: 0.5, borderColor: T.border,
    borderRadius: 14,
    padding: 16, gap: 4,
  },
  tileIcon: { fontSize: 24 },
  tileLabel: { color: T.text, fontWeight: '700', fontSize: 14, fontFamily: 'monospace' },
  tileSub: { color: T.muted, fontSize: 11, fontFamily: 'monospace' },

  // Page
  pageTitle: { fontSize: 26, fontWeight: '800', color: T.text, lineHeight: 30, marginBottom: 6 },

  // Cards
  card: {
    backgroundColor: T.surface,
    borderWidth: 0.5, borderColor: T.border,
    borderRadius: 14,
    padding: 18, gap: 10,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 },
  cardTitle: { color: T.text, fontWeight: '700', fontSize: 16, flex: 1 },

  // Tag
  tag: { borderWidth: 0.5, borderRadius: 4, paddingHorizontal: 8, paddingVertical: 3 },
  tagText: { fontSize: 9, fontFamily: 'monospace', fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },

  // Body
  body: { color: T.muted, fontSize: 14, lineHeight: 22 },
  strong: { color: T.text, fontWeight: '600' },

  monoLabel: { fontFamily: 'monospace', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 },

  // Code
  codeBlock: {
    backgroundColor: '#0d0d15',
    borderWidth: 0.5, borderColor: T.border,
    borderRadius: 8,
    padding: 14,
  },
  codeText: { color: '#b8c4d4', fontFamily: 'monospace', fontSize: 12, lineHeight: 20 },

  // Mini card
  miniCard: {
    backgroundColor: T.surface2,
    borderWidth: 0.5, borderColor: T.border,
    borderRadius: 10, padding: 12,
    flex: 1,
  },
  miniTitle: { color: T.text, fontWeight: '700', fontSize: 13, marginBottom: 4 },
  miniBody: { color: T.muted, fontSize: 12, lineHeight: 18 },

  twoCol: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },

  // Flow
  flowStep: {
    backgroundColor: T.surface2,
    borderWidth: 0.5, borderColor: T.border2,
    borderRadius: 6, paddingHorizontal: 10, paddingVertical: 6,
  },
  flowStepText: { color: T.text, fontFamily: 'monospace', fontSize: 11 },
  arrow: { color: T.muted, fontSize: 14 },

  // Drawer
  drawerHeader: { padding: 20, paddingBottom: 16, borderBottomWidth: 0.5, borderBottomColor: T.border, marginBottom: 8 },
  drawerLogo: { color: T.accent, fontFamily: 'monospace', fontWeight: '700', fontSize: 18, marginBottom: 4 },
  drawerSub: { color: T.muted, fontSize: 12 },
  drawerItem: { borderRadius: 8, paddingVertical: 12, paddingHorizontal: 14, marginBottom: 2 },
  drawerItemActive: { backgroundColor: T.surface2 },
  drawerItemText: { fontSize: 14, fontWeight: '600' },
  drawerFooter: { padding: 20, marginTop: 16, borderTopWidth: 0.5, borderTopColor: T.border },
  drawerFooterText: { color: T.muted, fontFamily: 'monospace', fontSize: 11 },
});
