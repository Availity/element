import{j as t}from"./iframe-CrcGLVvk.js";import{C as e}from"./Autocomplete-6WqKTTT6.js";import{B as i}from"./index-CdhoJlJC.js";import{P as s}from"./index-BKnkVvgt.js";import{T as a}from"./index-C2aqIxrC.js";import{G as l}from"./index-P_K2z3wz.js";import{b as n,a as d}from"./Types-KT_38BI3.js";import{u,F as c}from"./index.esm-T5U-Ld-0.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CAETcPYF.js";import"./index-DrRiigZ2.js";import"./index-BuQgW8Z7.js";import"./index-MVgG_W0q.js";import"./index-DkQayJH2.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-D5X2RMUi.js";import"./memoTheme-B7DToaOQ.js";import"./styled-CAv6Cwvf.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-CzE8Birq.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-Co_2tVHi.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-D9Dzlke9.js";import"./SelectFocusSourceContext-DnFZWP0A.js";import"./useSlot-CMbV7PNb.js";import"./mergeSlotProps-U7hTfiyJ.js";import"./useForkRef-BK-zK7i-.js";import"./useSlotProps-BTZ5wTmc.js";import"./Popover-CD5sinpU.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-BjmOH2BQ.js";import"./useTheme-CpHUuxFr.js";import"./utils-D1FK6Wct.js";import"./TransitionGroupContext-CM4pCI8B.js";import"./useTimeout-CFB_-B2l.js";import"./getReactElementRef-V9_q86je.js";import"./mergeSlotProps-0nXrt5Qa.js";import"./debounce-Be36O1Ab.js";import"./Modal-5SrtvBJc.js";import"./useEventCallback-BZJsM_5Q.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-CX5TK3OU.js";import"./Fade-Bnf7Hwk7.js";import"./Paper-CxZRHQuE.js";import"./List-xpgiDFGx.js";import"./utils-DoM3o7-Q.js";import"./useControlled-D92KEtLh.js";import"./createSvgIcon-BxrC3rSt.js";import"./OutlinedInput-Cy8ZyYzp.js";import"./FormHelperText-DIu9jgUG.js";import"./FormControlLabel-Cu2YUAmL.js";import"./Typography-CunPPS84.js";import"./Switch-DK27W0ed.js";import"./SwitchBase-Cjn8Lo81.js";import"./ButtonBase-D4z_Oc5J.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-BmkdriOO.js";import"./RadioGroup-DzyR2pih.js";import"./FormGroup-BnfjG82B.js";import"./Stack-UR4xro09.js";import"./styled-C-WwLZ0Z.js";import"./Box-BwSR6p7D.js";import"./Divider-aNxStzAR.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-BSeDAGlk.js";import"./FormControl-CPqMbIOZ.js";import"./isMuiElement-s4bY2oQx.js";import"./Grid-_VTgVqaI.js";import"./useInfiniteQuery-DCPXs1QW.js";import"./suspense-llEOAKtJ.js";import"./useBaseQuery-C-S6tUmT.js";import"./index-BSCwalfK.js";import"./index-Q4uRW9PH.js";import"./___vite-browser-external_commonjs-proxy-DvhErLNY.js";import"./index-CY8VLdQ2.js";import"./Autocomplete-DYSNfmou.js";import"./Close-DQ6lImOb.js";import"./usePreviousProps-D6vqhYcb.js";import"./Tooltip-B7iTFHJu.js";import"./Chip-DUYGPJ3y.js";import"./IconButton-QAJW_pwM.js";import"./CircularProgress-D0l-C9lG.js";import"./ListSubheader-BVS_vplS.js";import"./Button-Bh9og0C_.js";import"./Container-DAQ5mtxY.js";const Yt={title:"Form Components/Controlled Form/Autocomplete/ControlledAutocomplete",component:e,tags:["autodocs"],argTypes:{...d,...n}},r={render:m=>{const o=u();return t.jsx(c,{...o,children:t.jsxs("form",{onSubmit:o.handleSubmit(p=>p),children:[t.jsx(e,{...m}),t.jsxs(l,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[t.jsx(i,{disabled:!o?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>o.reset()}),t.jsx(i,{type:"submit",disabled:o?.formState?.isSubmitSuccessful,children:"Submit"})]}),o?.formState?.isSubmitSuccessful?t.jsxs(s,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[t.jsx(a,{variant:"h2",children:"Submitted Values"}),t.jsx("pre",{"data-testid":"result",children:JSON.stringify(o.getValues(),null,2)})]}):null]})})},args:{name:"controlledAutocomplete",options:["Option 1","Option 2"],rules:{required:"This is required."},FieldProps:{label:"Autocomplete Label"}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => {
    const methods = useForm();
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledAutocomplete {...args} />
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledAutocomplete',
    options: ['Option 1', 'Option 2'],
    rules: {
      required: 'This is required.'
    },
    FieldProps: {
      label: 'Autocomplete Label'
    }
  }
}`,...r.parameters?.docs?.source}}};const Zt=["_ControlledAutoComplete"];export{r as _ControlledAutoComplete,Zt as __namedExportsOrder,Yt as default};
