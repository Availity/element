import{j as t}from"./iframe-CjYVgOKQ.js";import{C as e}from"./Autocomplete-B8e0Qsti.js";import{B as i}from"./index-CZwQdxRP.js";import{P as s}from"./index-DTPHDVuh.js";import{T as a}from"./index-BJn3C7fJ.js";import{G as l}from"./index-xan-Fk2j.js";import{b as n,a as d}from"./Types-KT_38BI3.js";import{u,F as c}from"./index.esm-ZGExFoBZ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DBGDevNj.js";import"./index-D-7joZfn.js";import"./index-CFX-FHIG.js";import"./index-MVgG_W0q.js";import"./index-BWfOziND.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-CU-JQjQx.js";import"./memoTheme-DXDbR1Ob.js";import"./styled-1ZXil9aj.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-CrPjWl28.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-BpqUPWxF.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-CF8yFXRE.js";import"./SelectFocusSourceContext-sJjSz7pl.js";import"./useSlot-CniDgRfQ.js";import"./mergeSlotProps-wAEdJYg4.js";import"./useForkRef-D9KCI3Zz.js";import"./useSlotProps-By21_Xj5.js";import"./Popover-DYaqiDia.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-DwzLTAwH.js";import"./useTheme-DEUnZF1R.js";import"./utils-VSzR6mJa.js";import"./TransitionGroupContext-DsUR_LNg.js";import"./useTimeout-jLKso5Bg.js";import"./getReactElementRef-BwOAlnri.js";import"./mergeSlotProps-DKfggrKv.js";import"./debounce-Be36O1Ab.js";import"./Modal-CLlrglUS.js";import"./useEventCallback-DacZV53I.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-CJnYk4As.js";import"./Fade-nNkK7IyM.js";import"./Paper-VseMKZWB.js";import"./List-CJqocMSl.js";import"./utils-DoM3o7-Q.js";import"./useControlled-BOyp7n4s.js";import"./createSvgIcon-COjD8Sl0.js";import"./OutlinedInput-fzL98-UW.js";import"./FormHelperText-ByzFR5zb.js";import"./FormControlLabel-CmMd1tos.js";import"./Typography-BAZEBjqZ.js";import"./Switch-pWb000rK.js";import"./SwitchBase-Ou20M6iJ.js";import"./ButtonBase-Ir5SGJsO.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-BwbgkKZb.js";import"./RadioGroup-PUqiRDxF.js";import"./FormGroup-cduQdokT.js";import"./Stack-ANgzKhd0.js";import"./styled-E0bSmdYt.js";import"./Box-DZWtj9Ce.js";import"./Divider-CrRzqAGC.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-CFIaEZxo.js";import"./FormControl-DDsPFzfN.js";import"./isMuiElement-CeT7eBh4.js";import"./Grid-DHiHyyxl.js";import"./useInfiniteQuery-C1fsY0J9.js";import"./suspense-D_HkyHV4.js";import"./useBaseQuery-B52TLiQN.js";import"./index-BenXQbm5.js";import"./index-CjjaFTkK.js";import"./___vite-browser-external_commonjs-proxy-D1m3cdm1.js";import"./index-CY8VLdQ2.js";import"./Autocomplete-BoebnAGf.js";import"./Close-DaYXoail.js";import"./usePreviousProps-CjiNfOKm.js";import"./Tooltip-CUqNkbjo.js";import"./Chip-BewV4K-x.js";import"./IconButton-CFogPSUv.js";import"./CircularProgress-BWOMZEOb.js";import"./ListSubheader-DippTijv.js";import"./Button-Bvrql1s5.js";import"./Container-CW8dvNop.js";const Yt={title:"Form Components/Controlled Form/Autocomplete/ControlledAutocomplete",component:e,tags:["autodocs"],argTypes:{...d,...n}},r={render:m=>{const o=u();return t.jsx(c,{...o,children:t.jsxs("form",{onSubmit:o.handleSubmit(p=>p),children:[t.jsx(e,{...m}),t.jsxs(l,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[t.jsx(i,{disabled:!o?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>o.reset()}),t.jsx(i,{type:"submit",disabled:o?.formState?.isSubmitSuccessful,children:"Submit"})]}),o?.formState?.isSubmitSuccessful?t.jsxs(s,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[t.jsx(a,{variant:"h2",children:"Submitted Values"}),t.jsx("pre",{"data-testid":"result",children:JSON.stringify(o.getValues(),null,2)})]}):null]})})},args:{name:"controlledAutocomplete",options:["Option 1","Option 2"],rules:{required:"This is required."},FieldProps:{label:"Autocomplete Label"}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
