import{j as t}from"./iframe-CgWeiHbC.js";import{C as e}from"./Autocomplete-BsczRYfO.js";import{B as i}from"./index-DdrKUElO.js";import{P as s}from"./index-CL4KbuhF.js";import{T as a}from"./index-1fHdsz6T.js";import{G as l}from"./index-D8p15u05.js";import{b as n,a as d}from"./Types-KT_38BI3.js";import{u,F as c}from"./index.esm-revdofUy.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BHOtoB2R.js";import"./index-qeorsfaf.js";import"./index-CnYlYpan.js";import"./index-MVgG_W0q.js";import"./index-CiFcexdB.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-ZWAP-fM8.js";import"./memoTheme-BtMtmLbU.js";import"./styled-DmfqcmCP.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-C4n7HVZE.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-DTNbrzfK.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-kwXXw_ub.js";import"./SelectFocusSourceContext-B0ZvNLoq.js";import"./useSlot-CfnrwJ4U.js";import"./mergeSlotProps-BhCmTjH5.js";import"./useForkRef-Dvphpy-p.js";import"./useSlotProps-6fSc2y7s.js";import"./Popover-fubFAev1.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-BjozSVMb.js";import"./useTheme-X5UaMtsQ.js";import"./utils-Cv1TDHU1.js";import"./TransitionGroupContext-rbrUiv46.js";import"./useTimeout-BFEmfHkj.js";import"./getReactElementRef-D5o7pnjc.js";import"./mergeSlotProps-B6haWt8A.js";import"./debounce-Be36O1Ab.js";import"./Modal-8YCnMRD_.js";import"./useEventCallback-C0nkACXQ.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-zi02Jfa7.js";import"./Fade-CG3VH1Dz.js";import"./Paper-C8rTIiY9.js";import"./List-CaX3lKM0.js";import"./utils-DoM3o7-Q.js";import"./useControlled-CZMR7u1a.js";import"./createSvgIcon-DmsrPrJX.js";import"./OutlinedInput-Bcai2vME.js";import"./FormHelperText-pNG7de0r.js";import"./FormControlLabel-CZPWlXse.js";import"./Typography-zQJFoIRd.js";import"./Switch-DnEzYeXx.js";import"./SwitchBase-DhZkWLPq.js";import"./ButtonBase-wisSss3G.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-DT-bNFge.js";import"./RadioGroup-DD5Rw4Xr.js";import"./FormGroup-BZaDMcfC.js";import"./Stack-CrVJ2ImG.js";import"./styled-CHpFePm4.js";import"./Box-HFFTLo3V.js";import"./Divider-BChgMu3Y.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-TMiRMrGm.js";import"./FormControl-CU7F1MK2.js";import"./isMuiElement-BmJOXm9M.js";import"./Grid-Dmi2dGso.js";import"./useInfiniteQuery-BNVLV8u1.js";import"./suspense-C3OJWh64.js";import"./useBaseQuery-Cj4uC3Xd.js";import"./index-O_0p_wTk.js";import"./index-CjcBglt7.js";import"./___vite-browser-external_commonjs-proxy-BehG4ZU-.js";import"./index-CY8VLdQ2.js";import"./Autocomplete-BzaCcZvu.js";import"./Close-Dqp7exV-.js";import"./usePreviousProps-Dn2AhxUb.js";import"./Tooltip-CbJ6Du2u.js";import"./Chip-BXk7_yAH.js";import"./IconButton-_fxSwIqW.js";import"./CircularProgress-BmnuVq1G.js";import"./ListSubheader-l15Bbv2_.js";import"./Button-D0Ms8rr7.js";import"./Container-CTmYZ_kq.js";const Yt={title:"Form Components/Controlled Form/Autocomplete/ControlledAutocomplete",component:e,tags:["autodocs"],argTypes:{...d,...n}},r={render:m=>{const o=u();return t.jsx(c,{...o,children:t.jsxs("form",{onSubmit:o.handleSubmit(p=>p),children:[t.jsx(e,{...m}),t.jsxs(l,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[t.jsx(i,{disabled:!o?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>o.reset()}),t.jsx(i,{type:"submit",disabled:o?.formState?.isSubmitSuccessful,children:"Submit"})]}),o?.formState?.isSubmitSuccessful?t.jsxs(s,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[t.jsx(a,{variant:"h2",children:"Submitted Values"}),t.jsx("pre",{"data-testid":"result",children:JSON.stringify(o.getValues(),null,2)})]}):null]})})},args:{name:"controlledAutocomplete",options:["Option 1","Option 2"],rules:{required:"This is required."},FieldProps:{label:"Autocomplete Label"}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
