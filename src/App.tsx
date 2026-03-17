

import { StyledEngineProvider } from '@mui/material/styles';
import TreeNonPro from './TreeNonPro';
import TreePro from './TreePro';
import { LicenseInfo } from '@mui/x-license';

LicenseInfo.setLicenseKey('YOUR_LICENSE_KEY');

function App() {
  return (<>
    <StyledEngineProvider injectFirst>
      <div>Non Pro Version</div>
      <TreeNonPro />
      <div>Pro Version</div>
      <TreePro />
    </StyledEngineProvider>
    </>
  )
}

export default App
