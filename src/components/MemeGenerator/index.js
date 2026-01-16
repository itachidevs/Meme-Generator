import {Component} from 'react'
import {
  AppContainer,
  MemeGeneratorContainer,
  Heading,
  FormContainer,
  CustomLabel,
  CustomInput,
  CustomSelect,
  GenerateButton,
  MemeContainer,
  TextContent,
} from './styledComponents'

const fontSizesOptionsList = [
  {
    optionId: '8',
    displayText: '8',
  },
  {
    optionId: '12',
    displayText: '12',
  },
  {
    optionId: '16',
    displayText: '16',
  },
  {
    optionId: '20',
    displayText: '20',
  },
  {
    optionId: '24',
    displayText: '24',
  },
  {
    optionId: '28',
    displayText: '28',
  },
  {
    optionId: '32',
    displayText: '32',
  },
]
// Write your code here

class MemeGenerator extends Component {
  state = {
    backgroundImageInput: '',
    topTextInput: '',
    bottomTextInput: '',
    activeFontSizeId: fontSizesOptionsList[0].optionId,
    memeDetails: null,
  }

  onChangeBackgroundImage = event => {
    this.setState({backgroundImageInput: event.target.value})
  }

  onChangeTopText = event => {
    this.setState({topTextInput: event.target.value})
  }

  onChangeBottomText = event => {
    this.setState({bottomTextInput: event.target.value})
  }

  onChangeFontSize = event => {
    this.setState({activeFontSizeId: event.target.value})
  }

  onGenerateMeme = event => {
    event.preventDefault()
    const {
      backgroundImageInput,
      topTextInput,
      bottomTextInput,
      activeFontSizeId,
    } = this.state

    this.setState({
      memeDetails: {
        backgroundImage: backgroundImageInput,
        topText: topTextInput,
        bottomText: bottomTextInput,
        fontSize: activeFontSizeId,
      },
    })
  }

  renderMeme = () => {
    const {memeDetails} = this.state
    if (!memeDetails) return null

    const {backgroundImage, topText, bottomText, fontSize} = memeDetails
    return (
      <MemeContainer data-testid="meme" backgroundImage={backgroundImage}>
        <TextContent fontSize={fontSize}>{topText}</TextContent>
        <TextContent fontSize={fontSize}>{bottomText}</TextContent>
      </MemeContainer>
    )
  }

  render() {
    const {
      backgroundImageInput,
      topTextInput,
      bottomTextInput,
      activeFontSizeId,
    } = this.state

    return (
      <AppContainer>
        <MemeGeneratorContainer>
          <Heading>Meme Generator</Heading>
          <FormContainer onSubmit={this.onGenerateMeme}>
            <CustomLabel htmlFor="backgroundImageUrl">Image URL</CustomLabel>
            <CustomInput
              id="backgroundImageUrl"
              type="text"
              placeholder="Enter the Image URL"
              value={backgroundImageInput}
              onChange={this.onChangeBackgroundImage}
            />

            <CustomLabel htmlFor="topText">Top Text</CustomLabel>
            <CustomInput
              id="topText"
              type="text"
              placeholder="Enter the Top Text"
              value={topTextInput}
              onChange={this.onChangeTopText}
            />

            <CustomLabel htmlFor="bottomText">Bottom Text</CustomLabel>
            <CustomInput
              id="bottomText"
              type="text"
              placeholder="Enter the Bottom Text"
              value={bottomTextInput}
              onChange={this.onChangeBottomText}
            />

            <CustomLabel htmlFor="select">Font Size</CustomLabel>
            <CustomSelect
              id="select"
              value={activeFontSizeId}
              onChange={this.onChangeFontSize}
            >
              {fontSizesOptionsList.map(eachOption => (
                <option key={eachOption.optionId} value={eachOption.optionId}>
                  {eachOption.displayText}
                </option>
              ))}
            </CustomSelect>

            <GenerateButton type="submit">Generate</GenerateButton>
          </FormContainer>
          {this.renderMeme()}
        </MemeGeneratorContainer>
      </AppContainer>
    )
  }
}

export default MemeGenerator
