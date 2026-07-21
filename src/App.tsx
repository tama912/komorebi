import { NavigationProvider, useNavigation } from "./app/navigation";
import { screens } from "./app/screens";
import { AssessmentResultProvider } from "./features/assessment/AssessmentResultProvider";

/**
 * 現在の画面をレジストリから引いて描画するだけ。
 * key に画面IDを渡すことで、遷移のたびに登場フェードが働く。
 */
function CurrentScreen() {
  const { current } = useNavigation();
  const Screen = screens[current];
  return <Screen key={current} />;
}

export default function App() {
  return (
    <NavigationProvider initial="home">
      <AssessmentResultProvider>
        <CurrentScreen />
      </AssessmentResultProvider>
    </NavigationProvider>
  );
}
