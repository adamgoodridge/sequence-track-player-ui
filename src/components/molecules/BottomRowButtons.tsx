
import { useState } from "react"
import BootStrapButton from '@components/atoms/BootStrapButton';
import RegularChangeButton from "@handlers/ButtonApi/RegularChangeButton";
import ShuffleButton from "@handlers/ButtonApi/ShuffleButton";
import type BooleanButton from "@handlers/ButtonApi/BooleanButton";

const BottomRowButtons: React.FC<{ feedId: number }> = ({ feedId }) => {

    const [isLoading, setIsLoading] = useState(false);
    const [, forceUpdate] = useState(0);

    const regularChangeButton = new RegularChangeButton(() => forceUpdate((n) => n + 1));
    const shuffleButton = new ShuffleButton(() => forceUpdate((n) => n + 1));
    const buttons : BooleanButton[] = [
        regularChangeButton, shuffleButton
    ];

    // make sure buttons are loaded only once and not on every render
    const [stableButtons] = useState<BooleanButton[]>(() => {
        const b: BooleanButton[] = [
            new RegularChangeButton(() => forceUpdate((n) => n + 1)),
            new ShuffleButton(() => forceUpdate((n) => n + 1))
        ];
        // call load if available
        b.forEach(btn => { (btn as any).load?.(); });
        return b;
    });

    // replace the ephemeral `buttons` array with the stable instances
    buttons.length = 0;
    buttons.push(...stableButtons);

    const handleClick = async (index: number) => {
        if (isLoading) return;
        setIsLoading(true);
        try {
            await buttons[index].onClick();
        } catch (error) {
            console.error('Button click error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        buttons.map((button, index) => (
            <BootStrapButton
                key={index}
                onClick={() => { void handleClick(index); }}
                disabled={isLoading}
                variant={button.getVariant()}

            >
                {isLoading ? 'Loading...' : button.getTitle()}
            </BootStrapButton>
        ))
    );
};
export default BottomRowButtons;