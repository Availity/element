import{j as t}from"./iframe-DyHeT_5q.js";import{C as e}from"./Autocomplete-De_N_Dpe.js";import{B as i}from"./index-Dt-aR_ii.js";import{P as s}from"./index-DhrVei1g.js";import{T as a}from"./index-CevLvXbS.js";import{G as l}from"./index-qewlvbN7.js";import{b as n,a as d}from"./Types-KT_38BI3.js";import{u,F as c}from"./index.esm-Csht02-h.js";import"./preload-helper-PPVm8Dsz.js";import"./index-D8PZqczi.js";import"./index-DW65wgMj.js";import"./index-i1A7idDC.js";import"./index-MVgG_W0q.js";import"./index-BWblzynr.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-DTdM0dj6.js";import"./memoTheme-Dnt2HRvC.js";import"./styled-Cet-vI6o.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-B_RC2Gt8.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-CIDeM0OO.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-IfXORtmh.js";import"./SelectFocusSourceContext-BCIq02yE.js";import"./useSlot-B6gUFe8V.js";import"./mergeSlotProps-C-PbtIAS.js";import"./useForkRef-BMjc2BkJ.js";import"./useSlotProps-CII2xttG.js";import"./Popover-CERp8-iM.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-CdmX6u-j.js";import"./useTheme-D1vd7knm.js";import"./utils-DwlMNNjj.js";import"./TransitionGroupContext-CHrxNh6U.js";import"./useTimeout-IiCYoRGw.js";import"./getReactElementRef-Ccp5kOJx.js";import"./mergeSlotProps-CMKSVCFD.js";import"./debounce-Be36O1Ab.js";import"./Modal-D4uXPdH7.js";import"./useEventCallback-BjsNc7TO.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-CcTKlqVD.js";import"./Fade-D0cDXVDS.js";import"./Paper-B-fczD7D.js";import"./List-Qte_xbU5.js";import"./utils-DoM3o7-Q.js";import"./useControlled-C4mubeow.js";import"./createSvgIcon-C12TXkzE.js";import"./OutlinedInput-DodLaQ8M.js";import"./FormHelperText-CKWJ9eqL.js";import"./FormControlLabel-C9kxjcYu.js";import"./Typography-oKlEE0mt.js";import"./Switch-CfJM33eX.js";import"./SwitchBase-aRufeXd9.js";import"./ButtonBase-bTp5jAxp.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-BnB-UaTZ.js";import"./RadioGroup-hHocvOI4.js";import"./FormGroup-DdjuaLRJ.js";import"./Stack-Dc_V6M9Q.js";import"./styled-BJ75IswZ.js";import"./Box-CnuGyfXC.js";import"./Divider-DsHb_Z5k.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-C08lmrfp.js";import"./FormControl-Cm_vHcsi.js";import"./isMuiElement-D982bV0K.js";import"./Grid-DbuDv3C7.js";import"./useInfiniteQuery-Rg3XT5RM.js";import"./suspense-D-jUA3Ph.js";import"./useBaseQuery-kK2SFXm2.js";import"./index-BxsuzyxT.js";import"./index-CjGcYQqX.js";import"./___vite-browser-external_commonjs-proxy-CJ7A2lSr.js";import"./index-CY8VLdQ2.js";import"./Autocomplete-Bnfaxvam.js";import"./Close-BCjclyK9.js";import"./usePreviousProps-kjIvIb4h.js";import"./Tooltip-Dc26Ns7d.js";import"./Chip-Du8rc65U.js";import"./IconButton-CMXTykzE.js";import"./CircularProgress-Do18LOcg.js";import"./ListSubheader-DPfrWctV.js";import"./Button-dzKcbPLY.js";import"./Container-xwG6gPBp.js";const Yt={title:"Form Components/Controlled Form/Autocomplete/ControlledAutocomplete",component:e,tags:["autodocs"],argTypes:{...d,...n}},r={render:m=>{const o=u();return t.jsx(c,{...o,children:t.jsxs("form",{onSubmit:o.handleSubmit(p=>p),children:[t.jsx(e,{...m}),t.jsxs(l,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[t.jsx(i,{disabled:!o?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>o.reset()}),t.jsx(i,{type:"submit",disabled:o?.formState?.isSubmitSuccessful,children:"Submit"})]}),o?.formState?.isSubmitSuccessful?t.jsxs(s,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[t.jsx(a,{variant:"h2",children:"Submitted Values"}),t.jsx("pre",{"data-testid":"result",children:JSON.stringify(o.getValues(),null,2)})]}):null]})})},args:{name:"controlledAutocomplete",options:["Option 1","Option 2"],rules:{required:"This is required."},FieldProps:{label:"Autocomplete Label"}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
