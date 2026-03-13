import BootStrapButton from '@components/atoms/BootStrapButton';
import { Component } from 'react'

interface FeedSettingsButtonState {
    name: string;
}

abstract class FeedSettingsButton extends Component<{}, FeedSettingsButtonState> {
    abstract onClick(): void;
    
    constructor(initialName: string = '') {
        super({});
        this.state = {
            name: initialName
        };
    }
    
    // Getter for name that reads from state
    get name(): string {
        return this.state.name;
    }
    
    // Setter for name that updates state (triggers re-render)
    set name(newName: string) {
        console.log('FeedSettingsButton setState called with:', newName);
        this.setState({ name: newName }, () => {
            console.log('FeedSettingsButton state updated to:', this.state.name);
        });
    }
    
    render() {
        console.log('Rendering FeedSettingsButton with name:', this.state.name);//
        return <BootStrapButton onClick={() => this.onClick()}
        >{this.state.name}</BootStrapButton>
    }
}
export default FeedSettingsButton;